import { NOVA_VALUES } from '../data';

export default function Ticker() {
  const loopValues = [...NOVA_VALUES, ...NOVA_VALUES];

  return (
    <div className="w-full bg-black/45 backdrop-blur-sm py-8 border-y border-white/5 overflow-hidden relative" id="ticker-bar">
      <div className="flex animate-[marquee_28s_linear_infinite] whitespace-nowrap gap-12">
        {loopValues.map((value, index) => (
          <span
            key={`${value.id}-${index}`}
            className="font-sans text-sm md:text-base font-extrabold tracking-tight text-zinc-500 uppercase flex items-center gap-3"
          >
            {value.title}
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
