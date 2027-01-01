
interface TabsProps {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
  activeClass?: string;
}

/** Simple pill tab bar used for challenge/meeting status filters. */
export function Tabs({ tabs, active, onChange, activeClass = 'bg-blue-600 text-white' }: TabsProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            active === tab ? activeClass : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
