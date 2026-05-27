import { useState, useCallback } from 'react'

const STORAGE_KEY = 'lead-tracker-v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function persist(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
}

export function useLeads() {
  const [leads, setLeads] = useState(load)

  const save = useCallback((next) => {
    setLeads(next)
    persist(next)
  }, [])

  const addLead = useCallback((fields) => {
    const lead = { ...fields, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    save((prev) => [...prev, lead])
    return lead
  }, [save])

  const updateLead = useCallback((id, fields) => {
    save((prev) => prev.map(l => l.id === id ? { ...l, ...fields } : l))
  }, [save])

  const deleteLead = useCallback((id) => {
    save((prev) => prev.filter(l => l.id !== id))
  }, [save])

  return { leads, addLead, updateLead, deleteLead }
}
