import { useEffect, useRef, useState } from 'react';
import { Eraser, Grid3X3, Pencil, RotateCcw, X } from 'lucide-react';

interface ScratchpadDrawerProps {
  accentHex: string;
  onClose: () => void;
}

const INK_COLORS = [
  { id: 'blue', label: 'Синий', hex: '#0284C7' },
  { id: 'violet', label: 'Фиолетовый', hex: '#5B4FE9' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D48' },
  { id: 'green', label: 'Зелёный', hex: '#059669' },
];

export function ScratchpadDrawer({ accentHex, onClose }: ScratchpadDrawerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [inkColor, setInkColor] = useState<string>(accentHex);
  const [isEraser, setIsEraser] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.floor(240 * dpr);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    drawingRef.current = true;
    lastPointRef.current = pt;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.fillStyle = inkColor;
    ctx.arc(pt.x, pt.y, isEraser ? 10 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const pt = getPoint(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = isEraser ? 20 : 4;
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (drawingRef.current) {
      drawingRef.current = false;
      lastPointRef.current = null;
      setStrokeCount((c) => c + 1);
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  return (
    <div className="rounded-2xl border-2 border-[#EAE1D2] bg-[#FCF8F0] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Pencil className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          <span className="text-xs font-extrabold text-[#2B2433]">
            Листок-черновик — рисуй схемы, считай столбиком или отмечай слоги
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {INK_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setInkColor(c.hex);
                setIsEraser(false);
              }}
              aria-label={`Цвет: ${c.label}`}
              title={c.label}
              className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                !isEraser && inkColor === c.hex
                  ? 'scale-110 border-[#2B2433] shadow-xs'
                  : 'border-white'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}

          <button
            type="button"
            onClick={() => setIsEraser((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
              isEraser
                ? 'bg-[#FFF1F4] border-[#E11D48] text-[#9F1239]'
                : 'bg-white border-[#EAE1D2] text-[#4E4657] hover:bg-[#FFFDF9]'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ластик</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
              showGrid
                ? 'bg-[#E8F6FF] border-[#BAE6FD] text-[#075985]'
                : 'bg-white border-[#EAE1D2] text-[#4E4657]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Клетка</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={strokeCount === 0}
            className="px-2.5 py-1.5 rounded-xl border-2 border-[#EAE1D2] bg-white text-[#4E4657] text-xs font-bold hover:bg-[#FFFDF9] disabled:opacity-45 inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Очистить</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Свернуть черновик"
            className="p-1.5 rounded-xl border-2 border-[#EAE1D2] bg-white text-[#5C5366] hover:text-[#2B2433] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={`relative rounded-2xl border-2 border-[#D8CEBE] overflow-hidden bg-white ${
          showGrid ? 'paper-math-grid' : ''
        }`}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-[240px] block touch-none cursor-crosshair"
        />
        {strokeCount === 0 && (
          <span className="pointer-events-none absolute bottom-2.5 right-3 text-[11px] font-semibold text-[#94A3B8]">
            Води пальцем или мышкой прямо здесь
          </span>
        )}
      </div>
    </div>
  );
}
