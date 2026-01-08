import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();
const db = admin.firestore();

// Helper: chunk array into batches
function chunkArray<T>(arr: T[], size: number) {
  const res: T[][] = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

export const sendEventNotification = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'The function must be called while authenticated.');
  }

  const callerSnap = await db.doc(`users/${context.auth.uid}`).get();
  const caller = callerSnap.data();
  if (!caller || caller.role !== 'eventAdmin') {
    throw new functions.https.HttpsError('permission-denied', 'Only event admins can send notifications.');
  }

  const { eventId, title, body } = data;
  if (!eventId || !title || !body) {
    throw new functions.https.HttpsError('invalid-argument', 'eventId, title and body are required');
  }

  // Fetch registrations for the event
  const regsSnap = await db.collection('registrations').where('eventId', '==', eventId).get();
  if (regsSnap.empty) return { success: true, sent: 0 };

  const tokens: string[] = [];
  const userMap: Record<string, string[]> = {};

  // Collect tokens from each registered user
  for (const docSnap of regsSnap.docs) {
    const reg = docSnap.data();
    const uid = reg.userId;
    if (!uid) continue;
    const userSnap = await db.doc(`users/${uid}`).get();
    const user = userSnap.data();
    const fcmTokens = (user?.fcmTokens || []) as string[];
    if (fcmTokens.length) {
      userMap[uid] = fcmTokens;
      tokens.push(...fcmTokens);
    }
  }

  if (!tokens.length) return { success: true, sent: 0 };

  // Send in batches of 500 (FCM limit)
  const batches = chunkArray(tokens, 500);
  let successCount = 0;
  const invalidTokensByUser: Record<string, string[]> = {};

  for (const batch of batches) {
    const message = {
      notification: { title, body },
      tokens: batch,
      data: { eventId: String(eventId) },
    } as admin.messaging.MulticastMessage;

    const resp = await admin.messaging().sendMulticast(message);
    successCount += resp.successCount;

    // Cleanup invalid tokens
    resp.responses.forEach((r, idx) => {
      if (!r.success) {
        const token = batch[idx];
        // find which user had this token
        for (const uid of Object.keys(userMap)) {
          if (userMap[uid].includes(token)) {
            invalidTokensByUser[uid] = invalidTokensByUser[uid] || [];
            invalidTokensByUser[uid].push(token);
            break;
          }
        }
      }
    });
  }

  // Remove invalid tokens and write notification records
  const writes: Promise<any>[] = [];
  const now = admin.firestore.FieldValue.serverTimestamp();
  for (const uid of Object.keys(userMap)) {
    const validTokens = (userMap[uid] || []).filter(t => !(invalidTokensByUser[uid] || []).includes(t));
    writes.push(db.doc(`users/${uid}`).update({ fcmTokens: validTokens }));

    const notif = {
      title,
      body,
      eventId,
      createdAt: now,
      read: false,
    };
    writes.push(db.collection(`users/${uid}/notifications`).add(notif));
  }

  await Promise.all(writes).catch((e) => console.warn('post-send writes failed', e));

  return { success: true, sent: successCount };
});
