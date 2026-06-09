import { useRef, useState, useCallback } from 'react';

/**
 * Canvas 操作历史栈 Hook
 * 以 ImageData 快照方式实现撤销/重做
 */
export function useCanvasHistory(maxSnapshots = 50) {
  const historyRef = useRef([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const pushSnapshot = useCallback((canvas) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // 截断当前位置之后的历史
    const newHistory = historyRef.current.slice(0, historyIndex + 1);
    newHistory.push(imageData);

    // 限制最大快照数
    if (newHistory.length > maxSnapshots) {
      newHistory.shift();
    } else {
      // 只有没被截断时才需要加 index
    }

    historyRef.current = newHistory;
    setHistoryIndex(newHistory.length - 1);
  }, [historyIndex, maxSnapshots]);

  const undo = useCallback((canvas) => {
    if (!canvas || historyIndex < 0) return;
    const newIndex = historyIndex - 1;
    setHistoryIndex(newIndex);

    const ctx = canvas.getContext('2d');
    if (newIndex >= 0) {
      ctx.putImageData(historyRef.current[newIndex], 0, 0);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [historyIndex]);

  const redo = useCallback((canvas) => {
    if (!canvas || historyIndex >= historyRef.current.length - 1) return;
    const newIndex = historyIndex + 1;
    setHistoryIndex(newIndex);

    const ctx = canvas.getContext('2d');
    ctx.putImageData(historyRef.current[newIndex], 0, 0);
  }, [historyIndex]);

  const clear = useCallback((canvas) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    historyRef.current = [];
    setHistoryIndex(-1);
  }, []);

  const canUndo = historyIndex >= 0;
  const canRedo = historyIndex < historyRef.current.length - 1;

  // 画布是否有内容（有可撤销的历史快照即表示有内容）
  const hasContent = historyIndex >= 0;

  return { pushSnapshot, undo, redo, clear, canUndo, canRedo, hasContent, historyRef };
}
