import { useState, useEffect } from 'react'
import { STAGES, EMPTY_FORM } from '../constants'

export default function LeadModal({ lead, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(lead ? { ...EMPTY_FORM, ...lead } : EMPTY_FORM)
    setErrors({})
  }, [lead])

  function set(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email'
    }
    if (form.value && isNaN(Number(form.value))) {
      next.value = 'Must be a number'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSave({ ...form, value: form.value === '' ? '' : Number(form.value) })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {lead ? 'Edit Prospect' : 'Add Prospect'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          <Field label="Name *" error={errors.name}>
            <input
              autoFocus
              value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Jane Smith"
              className={inputCls(errors.name)}
            />
          </Field>

          <Field label="Company" error={errors.company}>
            <input
              value={form.company}
              onChange={e => set('company', e.target.value)}
              placeholder="Acme Corp"
              className={inputCls()}
            />
          </Field>

          <Field label="Email" error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              placeholder="jane@acme.com"
              className={inputCls(errors.email)}
            />
          </Field>

          <Field label="Stage">
            <select
              value={form.stage}
              onChange={e => set('stage', e.target.value)}
              className={inputCls()}
            >
              {STAGES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </Field>

          <Field label="Deal Value ($)" error={errors.value}>
            <input
              value={form.value}
              onChange={e => set('value', e.target.value)}
              placeholder="5000"
              className={inputCls(errors.value)}
            />
          </Field>

          <Field label="Notes">
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Any context about this lead…"
              rows={3}
              className={`${inputCls()} resize-none`}
            />
          </Field>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition-colors cursor-pointer"
            >
              {lead ? 'Save Changes' : 'Add Prospect'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function inputCls(error) {
  return `w-full px-3 py-2 rounded-lg border text-sm text-gray-900 outline-none transition-colors ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-200'
      : 'border-gray-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-100'
  }`
}

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
