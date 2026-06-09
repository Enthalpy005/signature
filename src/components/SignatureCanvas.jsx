import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';

/**
 * 手写签名 Canvas 组件
 * 支持鼠标和触摸事件绘制
 */
const SignatureCanvas = forwardRef(function SignatureCanvas(
  { color = '#000000', strokeWidth = 3, onStrokeEnd },
  ref
) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);

  // 暴露 canvas 给父组件（用于导出和历史管理）
  useImperativeHandle(ref, () => ({
    getCanvas: () => canvasRef.current,
  }));

  // 处理高 DPI 屏幕
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;

    // 使用父容器尺寸
    const rect = parent.getBoundingClientRect();
    const width = rect.width || 600;
    const height = rect.height || 300;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCanvasPoint = useCallback((e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }, []);

  const startDrawing = useCallback((e) => {
    e.preventDefault();
    const point = getCanvasPoint(e);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.strokeStyle = color;
    ctx.lineWidth = strokeWidth;
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);

    isDrawingRef.current = true;
    lastPointRef.current = point;
  }, [color, strokeWidth, getCanvasPoint]);

  const draw = useCallback((e) => {
    e.preventDefault();
    if (!isDrawingRef.current) return;

    const point = getCanvasPoint(e);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.strokeStyle = color;
    ctx.lineWidth = strokeWidth;
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  }, [color, strokeWidth, getCanvasPoint]);

  const endDrawing = useCallback((e) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;

    if (onStrokeEnd) {
      onStrokeEnd(canvasRef.current);
    }
  }, [onStrokeEnd]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full border border-gray-300 rounded-lg bg-white cursor-crosshair touch-none"
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={endDrawing}
      onMouseLeave={endDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={endDrawing}
    />
  );
});

export default SignatureCanvas;
