const TABS = [
  { key: 'draw', label: '✍️ 手写签名' },
  { key: 'text', label: '🔤 文字签名' },
];

export default function ModeTabs({ mode, onModeChange }) {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onModeChange(tab.key)}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            mode === tab.key
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
