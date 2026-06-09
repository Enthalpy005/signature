import { useState, useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';

const FONT_GROUPS = [
  {
    label: '—— 中文手写/书法 ——',
    fonts: [
      { name: 'Ma Shan Zheng', label: '马山正楷', className: 'font-mashan' },
      { name: 'Zhi Mang Xing', label: '志莽行书', className: 'font-zhimang' },
      { name: 'Liu Jian Mao Cao', label: '建毛草书', className: 'font-liujian' },
      { name: 'Long Cang', label: '龙藏手写', className: 'font-longcang' },
      { name: 'ZCOOL KuaiLe', label: '快乐圆体', className: 'font-zcool-kuaile' },
      { name: 'ZCOOL QingKe HuangYou', label: '青客黄油', className: 'font-zcool-qingke' },
    ],
  },
  {
    label: '—— 英文手写 ——',
    fonts: [
      { name: 'Caveat', label: 'Caveat', className: 'font-caveat' },
      { name: 'Dancing Script', label: 'Dancing Script', className: 'font-dancing' },
      { name: 'Pacifico', label: 'Pacifico', className: 'font-pacifico' },
      { name: 'Great Vibes', label: 'Great Vibes', className: 'font-great-vibes' },
      { name: 'Sacramento', label: 'Sacramento', className: 'font-sacramento' },
      { name: 'Satisfy', label: 'Satisfy', className: 'font-satisfy' },
    ],
  },
];

/**
 * 文本签名组件
 * 输入文字 + 选择字体 → 渲染到 Canvas
 */
const TextSignature = forwardRef(function TextSignature(
  { color = '#000000', onContentChange },
  ref
) {
  const [text, setText] = useState('');
  const [font, setFont] = useState('Ma Shan Zheng');
  const canvasRef = useRef(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useImperativeHandle(ref, () => ({
    getCanvas: () => canvasRef.current,
  }));

  // 等待 Google Fonts 加载
  useEffect(() => {
    document.fonts.ready.then(() => setFontsLoaded(true));
  }, []);

  // 通知父组件内容变化
  useEffect(() => {
    onContentChange?.(text.trim().length > 0);
  }, [text, onContentChange]);

  // 初始化 Canvas 尺寸
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = rect.width || 600;
    const height = rect.height || 300;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }, []);

  // 渲染文字到 Canvas
  const renderText = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);

    if (!text.trim()) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      return;
    }

    ctx.fillStyle = color;
    // 动态计算字号，填满画布（中文每字约占 1em，英文约占 0.55em）
    const hasCJK = /[一-鿿㐀-䶿豈-﫿]/.test(text);
    const charWidthFactor = hasCJK ? 0.95 : 0.55;
    const fontSize = Math.min(h * 0.7, (w * 0.9) / Math.max(text.length * charWidthFactor, 1));
    const actualSize = Math.min(fontSize, 120);

    ctx.font = `${actualSize}px "${font}", cursive`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }, [text, font, color]);

  useEffect(() => {
    if (fontsLoaded) {
      renderText();
    }
  }, [text, font, color, fontsLoaded, renderText]);

  // 字体变化时确保已加载
  const handleFontChange = useCallback((newFont) => {
    setFont(newFont);
  }, []);

  return (
    <div className="flex flex-col gap-3 w-full h-full">
      {/* 输入区 */}
      <div className="flex gap-3 items-end">
        <div className="flex-1">
          <label className="block text-sm text-gray-600 mb-1">输入你的名字</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="请输入姓名..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">字体风格</label>
          <select
            value={font}
            onChange={(e) => handleFontChange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-lg"
          >
            {FONT_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.fonts.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* 预览区 */}
      <div className="flex-1 bg-white rounded-lg border border-gray-300 overflow-hidden min-h-[250px] relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
        {!text.trim() && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 pointer-events-none">
            输入文字后此处显示签名预览
          </div>
        )}
      </div>
    </div>
  );
});

export default TextSignature;
