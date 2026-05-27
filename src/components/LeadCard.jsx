import StageBadge from './StageBadge'

export default function LeadCard({ lead, onEdit, onDelete }) {
  const formatted = lead.value
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(lead.value)
    : null

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{lead.name}</p>
          {lead.company && (
            <p className="text-sm text-gray-500 truncate">{lead.company}</p>
          )}
        </div>
        <StageBadge stage={lead.stage} />
      </div>

      <div className="flex flex-col gap-1 text-sm text-gray-500">
        {lead.email && (
          <a
            href={`mailto:${lead.email}`}
            className="truncate hover:text-blue-600 transition-colors"
            onClick={e => e.stopPropagation()}
          >
            {lead.email}
          </a>
        )}
        {formatted && (
          <p className="font-medium text-gray-700">{formatted}</p>
        )}
        {lead.notes && (
          <p className="text-gray-400 line-clamp-2">{lead.notes}</p>
        )}
      </div>

      <div className="flex gap-2 pt-1 border-t border-gray-100">
        <button
          onClick={() => onEdit(lead)}
          className="flex-1 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(lead)}
          className="flex-1 py-1.5 text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
