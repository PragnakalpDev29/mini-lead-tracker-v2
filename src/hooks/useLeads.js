import { useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'lead-tracker-v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useLeads() {
  const [leads, setLeads] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
  }, [leads])

  const addLead = useCallback((fields) => {
    const lead = { ...fields, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    setLeads((prev) => [...prev, lead])
    return lead
  }, [])

  const updateLead = useCallback((id, fields) => {
    setLeads((prev) => prev.map(l => l.id === id ? { ...l, ...fields } : l))
  }, [])

  const deleteLead = useCallback((id) => {
    setLeads((prev) => prev.filter(l => l.id !== id))
  }, [])

  return { leads, addLead, updateLead, deleteLead }
}
