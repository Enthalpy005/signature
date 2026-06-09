import { downloadCanvas } from '../utils/download';

/**
 * 预览面板 + 下载按钮
 * 空内容时禁用导出
 */
export default function PreviewPanel({ canvasRef, disabled = false }) {
  const handleDownload = () => {
    if (disabled) return;
    const canvas = canvasRef?.current?.getCanvas?.();
    if (!canvas) return;
    downloadCanvas(canvas);
  };

  const handleCopyToClipboard = async () => {
    if (disabled) return;
    const canvas = canvasRef?.current?.getCanvas?.();
    if (!canvas) return;
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        alert('签名已复制到剪贴板');
      }, 'image/png');
    } catch {
      alert('复制失败，请尝试下载');
    }
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
      <span className="text-sm text-gray-500 font-medium">导出签名：</span>
      <button
        onClick={handleDownload}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
          disabled
            ? 'bg-gray-300 text-gray-400 cursor-not-allowed'
            : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        📥 下载 PNG
      </button>
      <button
        onClick={handleCopyToClipboard}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg transition-colors text-sm ${
          disabled
            ? 'border border-gray-200 text-gray-300 cursor-not-allowed'
            : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        📋 复制到剪贴板
      </button>
      {disabled && (
        <span className="text-xs text-gray-400">
          请先书写或输入签名内容
        </span>
      )}
    </div>
  );
}
