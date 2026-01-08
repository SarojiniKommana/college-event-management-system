/*
  Firebase Messaging Service Worker
  IMPORTANT: Replace the firebaseConfig below with your project's config
  or copy the same values you use in `src/lib/firebase.ts` into this file.

  Because service workers are served statically from /public, they cannot
  access `import.meta.env`. Paste your config here before deploying.
*/

importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

// TODO: replace these placeholders with your Firebase app config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notification = payload.notification || {};
  const title = notification.title || 'New notification';
  const options = {
    body: notification.body || '',
    data: payload.data || {},
  };
  self.registration.showNotification(title, options);
});
