import { useState, useEffect, useRef } from 'preact/hooks'
import { useAuth } from '../context/AuthContext.jsx'
import { getProfile, saveProfile } from '../services/profile.js'
import NavHeader from '../components/NavHeader.jsx'
import FieldRow from '../components/form/FieldRow.jsx'

const EMPTY_PROFILE = {
  logo:    { value: null, visible: true },
  name:    { value: '', visible: true },
  tagline: { value: '', visible: true },
  address: { value: '', visible: true },
  gst:     { value: '', visible: true },
  email:   { value: '', visible: true },
  phone:   { value: '', visible: true },
  website: { value: '', visible: true },
}

export default function ProfilePage() {
  const { session } = useAuth()
  const [profile, setProfile] = useState(EMPTY_PROFILE)
  const [saved, setSaved] = useState(false)
  const logoInputRef = useRef(null)

  useEffect(() => {
    const existing = getProfile(session.userId)
    if (existing) setProfile(existing)
  }, [])

  const setField = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: { ...prev[field], value },
    }))
  }

  const toggleVisible = (field) => {
    setProfile(prev => ({
      ...prev,
      [field]: { ...prev[field], visible: !prev[field].visible },
    }))
  }

  const handleLogoFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setField('logo', ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleLogoRemove = () => {
    setField('logo', null)
    if (logoInputRef.current) logoInputRef.current.value = ''
  }

  const handleSave = () => {
    saveProfile(session.userId, profile)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const field = (key) => ({
    field: profile[key],
    onChange: (val) => setField(key, val),
    onToggle: () => toggleVisible(key),
  })

  return (
    <div class="min-h-screen bg-gray-50">
      <NavHeader />
      <main class="max-w-xl mx-auto px-4 py-8">
        <div class="mb-6">
          <h1 class="text-xl font-bold text-gray-900">Business Profile</h1>
          <p class="text-sm text-gray-500 mt-1">
            Saved details auto-fill every new invoice you create.
          </p>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 p-6 space-y-1">
          {/* Logo upload */}
          <div class="py-2 mb-1">
            <label class="block text-xs text-gray-500 mb-2">Logo</label>
            {profile.logo.value ? (
              <div class="flex items-center gap-3">
                <img
                  src={profile.logo.value}
                  alt="Logo preview"
                  class="h-12 w-auto max-w-[120px] object-contain rounded border border-gray-200 p-1"
                />
                <button
                  onClick={handleLogoRemove}
                  class="text-xs text-red-500 hover:text-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <button
                  onClick={() => logoInputRef.current?.click()}
                  class="flex items-center gap-2 px-3 py-2 text-sm border border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-700 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
                  </svg>
                  Upload logo
                </button>
                <p class="text-xs text-gray-400 mt-1">Recommended: under 500KB</p>
              </div>
            )}
            <input
              ref={logoInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoFile}
              class="hidden"
            />
          </div>

          <FieldRow label="Business Name"  {...field('name')}    placeholder="Acme Studio" />
          <FieldRow label="Tagline"        {...field('tagline')} placeholder="Design & Strategy" />
          <FieldRow label="Address"        {...field('address')} placeholder="123 Main St, City" multiline />
          <FieldRow label="GST Number"     {...field('gst')}     placeholder="27AAACM1234K1ZP" />
          <FieldRow label="Email"          {...field('email')}   placeholder="hello@example.com" type="email" />
          <FieldRow label="Phone"          {...field('phone')}   placeholder="+91 98200 00000" />
          <FieldRow label="Website"        {...field('website')} placeholder="www.example.com" />
        </div>

        <div class="mt-5 flex items-center gap-3 justify-end">
          {saved && (
            <span class="text-sm text-green-600 font-medium">Profile saved.</span>
          )}
          <button
            onClick={handleSave}
            class="py-2.5 px-6 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors"
          >
            Save Profile
          </button>
        </div>
      </main>
    </div>
  )
}
