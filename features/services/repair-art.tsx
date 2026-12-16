import { repairs } from './repairs'

type Repair = (typeof repairs)[number]

const palettes: Record<string, string> = {
  screen: 'bg-blue-100 text-primary-dark',
  battery: 'bg-emerald-100 text-emerald-800',
  'charging-audio': 'bg-amber-100 text-amber-800',
  'water-damage': 'bg-cyan-100 text-cyan-800',
  motherboard: 'bg-indigo-100 text-indigo-700',
  'glass-camera': 'bg-rose-100 text-rose-800',
}

export function RepairArt({ repair }: { repair: Repair }) {
  const { id, icon: Icon } = repair
  return (
    <div aria-hidden className={'relative grid h-44 place-items-center overflow-hidden ' + palettes[id]}>
      <svg data-motion-image viewBox="0 0 320 180" className="h-44 w-full">
        <circle cx="160" cy="102" r="80" fill="white" opacity=".54" />
        <circle cx="160" cy="102" r="105" fill="none" stroke="currentColor" opacity=".16" />
        <g transform="rotate(-16 160 100)">
          <rect x="104" y="30" width="108" height="207" rx="21" fill="#0b1d35" />
          <rect x="108" y="30" width="108" height="207" rx="21" fill="white" stroke="#152e4b" strokeWidth="5" />
          <rect x="111" y="33" width="102" height="200" rx="18" fill="currentColor" opacity=".09" />
          {id === 'glass-camera' ? (
            <g fill="#14293f" stroke="#94a3b8" strokeWidth="3">
              <circle cx="133" cy="56" r="13" /><circle cx="133" cy="88" r="13" /><circle cx="164" cy="72" r="13" />
            </g>
          ) : <rect x="143" y="39" width="38" height="9" rx="5" fill="#14293f" />}
          {id === 'screen' ? (
            <path d="M112 75L151 82L175 103L210 77M175 103L154 130L162 143L117 180M175 103L182 132L213 159M153 82L151 51L140 35M154 130L112 132" fill="none" stroke="currentColor" strokeWidth="2" />
          ) : id === 'charging-audio' ? (
            <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
              {[9,19,28,13,23,8,16].map((h,i) => <path key={i} d={'M' + (132+i*10) + ' ' + (110-h) + 'v' + (h*2)} />)}
            </g>
          ) : id !== 'glass-camera' && <Icon x="131" y="79" width="62" height="62" strokeWidth="1.4" />}
        </g>
        <circle cx="225" cy="117" r="28" fill="white" />
        <Icon x="211" y="103" width="28" height="28" />
      </svg>
    </div>
  )
}
