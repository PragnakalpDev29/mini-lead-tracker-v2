export const STAGES = [
  { id: 'lead',        label: 'Lead',        color: 'bg-slate-100 text-slate-700 border-slate-200' },
  { id: 'contacted',   label: 'Contacted',   color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'proposal',    label: 'Proposal',    color: 'bg-violet-100 text-violet-700 border-violet-200' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { id: 'won',         label: 'Won',         color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { id: 'lost',        label: 'Lost',        color: 'bg-red-100 text-red-700 border-red-200' },
]

export const STAGE_MAP = Object.fromEntries(STAGES.map(s => [s.id, s]))

export const EMPTY_FORM = {
  name: '',
  company: '',
  email: '',
  stage: 'lead',
  value: '',
  notes: '',
}
