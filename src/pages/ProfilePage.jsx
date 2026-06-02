import { useState, useEffect, useRef } from 'preact/hooks'
import { useAuth } from '../context/AuthContext.jsx'
import { getProfile, saveProfile } from '../services/profile.js'
import NavHeader from '../components/NavHeader.jsx'
import FieldRow from '../components/form/FieldRow.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import { Spinner } from '../components/ui/Loader.jsx'
import { ImageIcon, CheckIcon } from '../components/ui/icons.jsx'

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
    let active = true
    getProfile(session.userId).then((existing) => {
      if (active && existing) setProfile(existing)
    })
    return () => { active = false }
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

  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await saveProfile(session.userId, profile)
    setSaving(false)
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
          <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Business Profile</h1>
          <p class="text-sm text-gray-500 mt-1">
            Saved details auto-fill every new invoice you create.
          </p>
        </div>

        <Card class="p-6 space-y-1">
          {/* Logo upload */}
          <div class="py-2 mb-1">
            <label class="block text-xs font-medium text-gray-500 mb-2">Logo</label>
            {profile.logo.value ? (
              <div class="flex items-center gap-4">
                <img
                  src={profile.logo.value}
                  alt="Logo preview"
                  class="h-14 w-auto max-w-[130px] object-contain rounded-lg border border-gray-200 p-1.5 bg-white"
                />
                <button
                  onClick={handleLogoRemove}
                  class="text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <button
                  onClick={() => logoInputRef.current?.click()}
                  class="group flex flex-col items-center justify-center gap-1.5 w-full py-6 text-sm border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-brand-300 hover:text-brand-500 hover:bg-brand-50/40 transition-colors"
                >
                  <ImageIcon size={22} />
                  <span class="font-medium">Upload logo</span>
                  <span class="text-xs text-gray-400">PNG or SVG, under 500KB</span>
                </button>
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
        </Card>

        <div class="mt-5 flex items-center gap-3 justify-end">
          {saved && (
            <span class="inline-flex items-center gap-1.5 text-sm text-green-600 font-medium">
              <CheckIcon size={15} /> Profile saved
            </span>
          )}
          <Button onClick={handleSave} size="lg" disabled={saving}>
            {saving ? <Spinner size={18} class="text-white" /> : 'Save Profile'}
          </Button>
        </div>
      </main>
    </div>
  )
}
