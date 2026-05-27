import { useState, useMemo } from 'react'
import { useLeads } from './hooks/useLeads'
import StageSummary from './components/StageSummary'
import LeadList from './components/LeadList'
import LeadModal from './components/LeadModal'
import ConfirmDialog from './components/ConfirmDialog'

export default function App() {
  const { leads, addLead, updateLead, deleteLead } = useLeads()
  const [filter, setFilter] = useState(null)
  const [editing, setEditing] = useState(null)    // null = closed, false = new, lead obj = edit
  const [deleting, setDeleting] = useState(null)  // null = closed, lead obj = pending confirm

  const visible = useMemo(
    () => filter ? leads.filter(l => l.stage === filter) : leads,
    [leads, filter]
  )

  function handleSave(fields) {
    if (editing && editing.id) {
      updateLead(editing.id, fields)
    } else {
      addLead(fields)
    }
    setEditing(null)
  }

  function handleDeleteConfirm() {
    deleteLead(deleting.id)
    setDeleting(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Lead Tracker</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage and track your sales prospects</p>
          </div>
          <button
            onClick={() => setEditing(false)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Prospect
          </button>
        </div>

        {/* Stage counters + filter */}
        <div className="mb-6">
          <StageSummary leads={leads} activeFilter={filter} onFilter={setFilter} />
        </div>

        {/* Active filter label */}
        {filter && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-500">Filtered by:</span>
            <button
              onClick={() => setFilter(null)}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
            >
              {filter}
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Lead grid */}
        <LeadList leads={visible} onEdit={setEditing} onDelete={setDeleting} />
      </div>

      {/* Add / Edit modal */}
      {editing !== null && (
        <LeadModal
          lead={editing || null}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}

      {/* Delete confirmation */}
      {deleting && (
        <ConfirmDialog
          lead={deleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  )
}
