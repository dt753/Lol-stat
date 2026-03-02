interface Tab {
  id:    string;
  label: string;
}

interface Props {
  tabs:     Tab[];
  active:   string;
  onChange: (id: string) => void;
}

export function TabNav({ tabs, active, onChange }: Props) {
  return (
    <div className="flex border-b border-gray-800">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative
              ${isActive
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
              }`}
          >
            {tab.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
