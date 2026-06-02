import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from './firebase.js'
import { seedForUser } from './seed.js'

const FRIENDLY = {
  'auth/invalid-email':        'That email address looks invalid.',
  'auth/missing-password':     'Please enter a password.',
  'auth/invalid-credential':   'Invalid email or password.',
  'auth/wrong-password':       'Invalid email or password.',
  'auth/user-not-found':       'Invalid email or password.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password':        'Password should be at least 6 characters.',
  'auth/too-many-requests':    'Too many attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
  'auth/popup-blocked':        'Popup blocked. Allow popups and try again.',
  'auth/account-exists-with-different-credential':
    'An account already exists with this email. Sign in with your password instead.',
  'auth/operation-not-allowed':
    'Google sign-in is not enabled for this project yet.',
}

const friendly = (code) => FRIENDLY[code] || 'Something went wrong. Please try again.'

export async function login(email, password) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password)
    return { success: true, userId: cred.user.uid }
  } catch (e) {
    return { success: false, error: friendly(e.code) }
  }
}

export async function signup(email, password) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password)
    // Seeding is best-effort — never fail the signup if sample data can't be written.
    try { await seedForUser(cred.user.uid) } catch (_) { /* ignore */ }
    return { success: true, userId: cred.user.uid }
  } catch (e) {
    return { success: false, error: friendly(e.code) }
  }
}

const googleProvider = new GoogleAuthProvider()

export async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    // First-time Google users get sample data, same as email signup.
    if (getAdditionalUserInfo(result)?.isNewUser) {
      try { await seedForUser(result.user.uid) } catch (_) { /* ignore */ }
    }
    return { success: true, userId: result.user.uid }
  } catch (e) {
    // User dismissing the popup isn't a real error — stay silent.
    if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') {
      return { success: false, error: '' }
    }
    return { success: false, error: friendly(e.code) }
  }
}

export async function logout() {
  await signOut(auth)
}

// Subscribe to auth-state changes. Calls cb with { userId, email } or null.
// Returns the unsubscribe function.
export function onAuthChange(cb) {
  return onAuthStateChanged(auth, (user) => {
    cb(user ? { userId: user.uid, email: user.email } : null)
  })
}

// Demo quick-fill helper: sign in to a fixed demo account, auto-provisioning
// (+ seeding) it the first time it's used so demo@/test@ work without manual
// console setup. Handles new-SDK email-enumeration protection where a failed
// sign-in returns auth/invalid-credential regardless of whether the user exists.
export async function ensureDemoAccount(email, password) {
  const first = await login(email, password)
  if (first.success) return first

  const created = await signup(email, password)
  if (created.success) return created

  // Account exists but sign-in failed for some other reason.
  if (created.error && created.error.includes('already exists')) {
    return { success: false, error: 'Demo account unavailable. Try again later.' }
  }
  return created
}
