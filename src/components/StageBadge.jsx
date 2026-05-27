import { STAGE_MAP } from '../constants'

export default function StageBadge({ stage }) {
  const s = STAGE_MAP[stage]
  if (!s) return null
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${s.color}`}>
      {s.label}
    </span>
  )
}
