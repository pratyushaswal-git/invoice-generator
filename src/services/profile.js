export function getProfile(userId) {
  const raw = localStorage.getItem(`profile_${userId}`)
  return raw ? JSON.parse(raw) : null
}

export function saveProfile(userId, profileData) {
  localStorage.setItem(`profile_${userId}`, JSON.stringify(profileData))
}
