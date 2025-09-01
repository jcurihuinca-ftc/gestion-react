const functions = require('firebase-functions');
const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp();
}

// Eliminar proyecto por ID
exports.deleteProject = functions.https.onCall(async (data) => {
  const { id } = data || {};
  if (!id) {
    throw new functions.https.HttpsError('invalid-argument', 'Falta el id del proyecto');
  }

  await admin.firestore().collection('projects').doc(id).delete();
  return { ok: true };
});

// Eliminar tarea por ID
exports.deleteTask = functions.https.onCall(async (data) => {
  const { id } = data || {};
  if (!id) {
    throw new functions.https.HttpsError('invalid-argument', 'Falta el id de la tarea');
  }

  await admin.firestore().collection('tasks').doc(id).delete();
  return { ok: true };
});
