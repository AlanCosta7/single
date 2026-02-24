const { initializeApp } = require('firebase-admin/app');
const { getFirestore, Timestamp, FieldValue } = require('firebase-admin/firestore');
var admin = require("firebase-admin");

import * as functions from 'firebase-functions'

var serviceAccount = require("../key/serviceAccountKey.json");

const defaultApp = initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const firestore = getFirestore(defaultApp)

firestore.settings({ timestampsInSnapshots: true })

export { functions, firestore, FieldValue, Timestamp }

