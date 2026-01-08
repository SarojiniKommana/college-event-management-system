import app, { db } from "./firebase";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { doc, setDoc, arrayUnion } from "firebase/firestore";

/**
 * Register service worker (should exist at /firebase-messaging-sw.js)
 */
export async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.register("/firebase-messaging-sw.js");
      return reg;
    } catch (err) {
      console.error("Service Worker registration failed:", err);
      throw err;
    }
  }
  throw new Error("Service workers are not supported in this browser.");
}

/**
 * Request notification permission, get FCM token and save to user's doc.
 * Requires VAPID key in `VITE_FIREBASE_VAPID_KEY` env var.
 */
export async function requestAndSaveFcmToken(uid: string) {
  if (!uid) throw new Error("UID required to save FCM token");

  // Request notification permission
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new Error("Notification permission not granted");
  }

  // Register SW and get token
  const swReg = await registerServiceWorker();
  const messaging = getMessaging(app as any);
  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined;
  if (!vapidKey) {
    console.warn("Missing VAPID key: set VITE_FIREBASE_VAPID_KEY in your .env file");
  }

  const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: swReg as any });
  if (!token) throw new Error("Unable to retrieve FCM token");

  // Save token to user's Firestore doc (adds to array)
  await setDoc(doc(db, "users", uid), { fcmTokens: arrayUnion(token) } as any, { merge: true });
  return token;
}

/**
 * Listen for foreground messages
 */
export function onForegroundMessage(cb: (payload: any) => void) {
  try {
    const messaging = getMessaging(app as any);
    onMessage(messaging, (payload) => {
      cb(payload);
    });
  } catch (err) {
    console.warn("onForegroundMessage setup failed:", err);
  }
}

export default {
  registerServiceWorker,
  requestAndSaveFcmToken,
  onForegroundMessage,
};
