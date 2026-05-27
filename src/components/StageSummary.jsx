import { STAGES } from '../constants'

export default function StageSummary({ leads, activeFilter, onFilter }) {
  const counts = leads.reduce((acc, l) => {
    acc[l.stage] = (acc[l.stage] || 0) + 1
    return acc
  }, {})

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onFilter(null)}
        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
          activeFilter === null
            ? 'bg-gray-800 text-white border-gray-800'
            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
        }`}
      >
        All <span className="ml-1 font-semibold">{leads.length}</span>
      </button>

      {STAGES.map(stage => (
        <button
          key={stage.id}
          onClick={() => onFilter(stage.id === activeFilter ? null : stage.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
            activeFilter === stage.id
              ? 'bg-gray-800 text-white border-gray-800'
              : `${stage.color} hover:opacity-80`
          }`}
        >
          {stage.label}
          <span className="ml-1.5 font-bold">{counts[stage.id] || 0}</span>
        </button>
      ))}
    </div>
  )
}
