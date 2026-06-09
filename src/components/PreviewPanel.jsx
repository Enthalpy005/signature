import { downloadCanvas } from '../utils/download';

/**
 * 预览面板 + 下载按钮
 */
export default function PreviewPanel({ canvasRef }) {
  const handleDownload = () => {
    const canvas = canvasRef?.current?.getCanvas?.();
    if (!canvas) return;
    downloadCanvas(canvas);
  };

  const handleCopyToClipboard = async () => {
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
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
      >
        📥 下载 PNG
      </button>
      <button
        onClick={handleCopyToClipboard}
        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
      >
        📋 复制到剪贴板
      </button>
    </div>
  );
}
