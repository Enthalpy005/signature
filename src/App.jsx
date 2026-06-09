import { useState, useRef, useCallback, useEffect } from 'react';
import ModeTabs from './components/ModeTabs';
import SignatureCanvas from './components/SignatureCanvas';
import TextSignature from './components/TextSignature';
import Toolbar from './components/Toolbar';
import PreviewPanel from './components/PreviewPanel';
import { useCanvasHistory } from './hooks/useCanvasHistory';

function App() {
  const [mode, setMode] = useState('draw');
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [hasTextContent, setHasTextContent] = useState(false);

  // Canvas refs
  const drawCanvasRef = useRef(null);
  const textCanvasRef = useRef(null);

  // 当前激活的 canvas ref
  const activeCanvasRef = mode === 'draw' ? drawCanvasRef : textCanvasRef;

  // 手写历史管理
  const { pushSnapshot, undo, redo, clear, canUndo, canRedo, hasContent: hasDrawContent } = useCanvasHistory();

  // 是否有内容：手写模式看历史快照，文字模式看输入
  const isEmpty = mode === 'draw' ? !hasDrawContent : !hasTextContent;

  // 笔画结束时保存快照
  const handleStrokeEnd = useCallback((canvas) => {
    pushSnapshot(canvas);
  }, [pushSnapshot]);

  // 清除
  const handleClear = useCallback(() => {
    clear(drawCanvasRef.current?.getCanvas());
  }, [clear]);

  // 撤销
  const handleUndo = useCallback(() => {
    undo(drawCanvasRef.current?.getCanvas());
  }, [undo]);

  // 重做
  const handleRedo = useCallback(() => {
    redo(drawCanvasRef.current?.getCanvas());
  }, [redo]);

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (mode !== 'draw') return;

      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          e.preventDefault();
          handleUndo();
        } else if (e.key === 'y') {
          e.preventDefault();
          handleRedo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, handleUndo, handleRedo]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-4 min-h-screen">
        {/* 标题 */}
        <header className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            ✍️ 在线签名
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            手写绘制 or 输入转签名，自由切换
          </p>
        </header>

        {/* 模式切换 */}
        <ModeTabs mode={mode} onModeChange={setMode} />

        {/* 工具栏 */}
        <Toolbar
          color={color}
          onColorChange={setColor}
          strokeWidth={strokeWidth}
          onStrokeWidthChange={setStrokeWidth}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onClear={handleClear}
          isDrawMode={mode === 'draw'}
        />

        {/* 签名画布区 */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden min-h-[300px]">
          {mode === 'draw' ? (
            <SignatureCanvas
              ref={drawCanvasRef}
              color={color}
              strokeWidth={strokeWidth}
              onStrokeEnd={handleStrokeEnd}
            />
          ) : (
            <div className="p-4 h-full">
              <TextSignature
                ref={textCanvasRef}
                color={color}
                onContentChange={setHasTextContent}
              />
            </div>
          )}
        </div>

        {/* 预览 + 导出 */}
        <PreviewPanel canvasRef={activeCanvasRef} disabled={isEmpty} />
      </div>
    </div>
  );
}

export default App;
