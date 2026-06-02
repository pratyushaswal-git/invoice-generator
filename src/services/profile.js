import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase.js'

export async function getProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? (snap.data().profile ?? null) : null
}

export async function saveProfile(uid, profileData) {
  await setDoc(doc(db, 'users', uid), { profile: profileData }, { merge: true })
}
