const PRESET_COLORS = [
  '#000000', '#e74c3c', '#e67e22', '#2ecc71',
  '#3498db', '#9b59b6', '#1abc9c', '#34495e',
];

/**
 * 工具栏：颜色选择、笔触粗细、撤销/重做/清除
 */
export default function Toolbar({
  color,
  onColorChange,
  strokeWidth,
  onStrokeWidthChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClear,
  isDrawMode = true,
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* 颜色选择 — 仅手写模式 */}
      {isDrawMode && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">颜色</span>
          <div className="flex gap-1">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => onColorChange(c)}
                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                  color === c ? 'border-blue-500 scale-110 shadow-md' : 'border-gray-300'
                }`}
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-6 h-6 rounded cursor-pointer border-0 p-0"
            title="自定义颜色"
          />
        </div>
      )}

      {/* 颜色选择 — 仅文字模式（简化：预设颜色） */}
      {!isDrawMode && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">颜色</span>
          <div className="flex gap-1">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => onColorChange(c)}
                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                  color === c ? 'border-blue-500 scale-110 shadow-md' : 'border-gray-300'
                }`}
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-6 h-6 rounded cursor-pointer border-0 p-0"
            title="自定义颜色"
          />
        </div>
      )}

      {/* 笔触粗细 — 仅手写模式 */}
      {isDrawMode && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">粗细</span>
          <input
            type="range"
            min="1"
            max="12"
            value={strokeWidth}
            onChange={(e) => onStrokeWidthChange(Number(e.target.value))}
            className="w-20 h-1 accent-blue-500 cursor-pointer"
          />
          <span className="text-xs text-gray-400 w-4">{strokeWidth}</span>
        </div>
      )}

      <div className="flex-1" />

      {/* 操作按钮 — 仅手写模式 */}
      {isDrawMode && (
        <div className="flex items-center gap-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="撤销 (Ctrl+Z)"
          >
            ↩ 撤销
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="重做 (Ctrl+Y)"
          >
            ↪ 重做
          </button>
          <button
            onClick={onClear}
            className="px-3 py-1.5 text-sm border border-red-300 text-red-500 rounded-md hover:bg-red-50 transition-colors"
            title="清除画布"
          >
            🗑 清除
          </button>
        </div>
      )}
    </div>
  );
}
