import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { ChapterNote, ChapterNotePatch } from "../types";

export default function ChapterNotebook({
  chapterName,
  value,
  onChange,
}: {
  chapterName: string;
  value: ChapterNote;
  onChange: (patch: ChapterNotePatch) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [penColor, setPenColor] = useState("#202938");
  const [brushSize, setBrushSize] = useState(3);
  const [eraser, setEraser] = useState(false);
  const [drawingNow, setDrawingNow] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !value.drawing) return;
    const image = new Image();
    image.onload = () => {
      const context = canvas.getContext("2d");
      if (context) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      }
    };
    image.src = value.drawing;
  }, [value.drawing]);

  function insertText(before: string, after = "") {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.text.slice(start, end) || "your text";
    const updated = value.text.slice(0, start) + before + selected + after + value.text.slice(end);
    onChange({ text: updated });
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + before.length + selected.length + after.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  function insertTemplate(template: string) {
    const separator = value.text.trim() ? "\n\n" : "";
    onChange({ text: value.text + separator + template });
    textareaRef.current?.focus();
  }

  function canvasPoint(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function startDrawing(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    canvas.setPointerCapture(event.pointerId);
    const point = canvasPoint(event);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = brushSize;
    context.strokeStyle = penColor;
    context.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    context.lineTo(point.x + 0.1, point.y + 0.1);
    context.stroke();
    setDrawingNow(true);
  }

  function continueDrawing(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawingNow) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const point = canvasPoint(event);
    context.lineWidth = eraser ? Math.max(brushSize * 3, 14) : brushSize;
    context.strokeStyle = penColor;
    context.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    context.lineTo(point.x, point.y);
    context.stroke();
  }

  function finishDrawing() {
    if (!drawingNow) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (canvas && context) {
      context.globalCompositeOperation = "source-over";
      onChange({ drawing: canvas.toDataURL("image/png") });
    }
    setDrawingNow(false);
  }

  function clearDrawing() {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    onChange({ drawing: "" });
  }

  return (
    <section className="chapter-notebook">
      <div className="notebook-heading">
        <div>
          <h4>📝 My Personal Notes</h4>
          <p>Make and save your own notes for {chapterName}.</p>
        </div>
        <button
          className="secondary notebook-toggle"
          onClick={() => onChange({ hidden: !value.hidden })}
        >
          {value.hidden ? "Open My Notes" : "Hide My Notes"}
        </button>
      </div>

      {!value.hidden && (
        <>
          <div className="notebook-toolbar" aria-label="Text formatting tools">
            <button type="button" onClick={() => insertText("**", "**")} title="Bold"><b>B</b></button>
            <button type="button" onClick={() => insertText("_", "_")} title="Italic"><i>I</i></button>
            <button type="button" onClick={() => insertText("==", "==")} title="Highlight">🖍 Highlight</button>
            <button type="button" onClick={() => insertTemplate("• ")} title="Bullet point">• Bullet</button>
            <button type="button" onClick={() => insertTemplate("1. ")} title="Numbered point">1. Number</button>
            <button type="button" onClick={() => insertTemplate("IMPORTANT: ")} title="Important note">★ Important</button>
          </div>

          <textarea
            ref={textareaRef}
            className="chapter-note-editor"
            value={value.text}
            onChange={(event) => onChange({ text: event.target.value })}
            placeholder={`Write your own notes for ${chapterName}...\n\nYou can add definitions, examples, articles, current affairs, PYQ facts and mains points.`}
            rows={9}
          />

          <div className="note-template-row">
            <span>Insert a note format:</span>
            <button type="button" className="secondary" onClick={() => insertTemplate("DIFFERENCE BETWEEN:\nConcept A | Concept B\nMeaning:\nFeatures:\nExamples:\n\n")}>＋ Difference box</button>
            <button type="button" className="secondary" onClick={() => insertTemplate("KEY FACTS\n• \n• \n• \n\n")}>＋ Key facts</button>
            <button type="button" className="secondary" onClick={() => insertTemplate("MAINS ANSWER POINTS\nIntroduction:\n1. \n2. \n3. \nConclusion:\n\n")}>＋ Mains points</button>
            <button type="button" className="secondary" onClick={() => insertTemplate("FLOWCHART\n[Starting point] → [Step 1] → [Step 2] → [Outcome]\n\n")}>＋ Flowchart</button>
          </div>

          <div className="drawing-section">
            <div className="drawing-heading">
              <div>
                <h5>🎨 Drawing &amp; Diagram Board</h5>
                <p>Draw flowcharts, maps, diagrams and handwritten points.</p>
              </div>
              <button type="button" className="danger" onClick={clearDrawing}>Clear board</button>
            </div>
            <div className="drawing-tools">
              <span className="tool-label">Pen colour</span>
              {["#202938", "#e53935", "#1976d2", "#16845c", "#9c27b0", "#f0a020"].map((color) => (
                <button
                  type="button"
                  key={color}
                  className={`pen-colour ${penColor === color && !eraser ? "selected" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => { setPenColor(color); setEraser(false); }}
                  aria-label={`Select pen colour ${color}`}
                  title={`Pen colour ${color}`}
                />
              ))}
              <label className="brush-control">
                Brush size
                <input type="range" min="1" max="14" value={brushSize} onChange={(event) => setBrushSize(Number(event.target.value))} />
                <span>{brushSize}px</span>
              </label>
              <button type="button" className={eraser ? "primary" : "secondary"} onClick={() => setEraser(!eraser)}>
                Eraser
              </button>
            </div>
            <canvas
              ref={canvasRef}
              className="chapter-drawing-canvas"
              width={1000}
              height={300}
              onPointerDown={startDrawing}
              onPointerMove={continueDrawing}
              onPointerUp={finishDrawing}
              onPointerCancel={finishDrawing}
              onLostPointerCapture={finishDrawing}
              aria-label="Personal notes drawing board"
            />
            <p className="drawing-hint">Use your mouse, touchpad or touchscreen to draw. Your drawing is saved automatically after each stroke.</p>
          </div>
          <p className="notebook-save-status">✓ Your notes and drawing are saved automatically in this chapter.</p>
        </>
      )}
    </section>
  );
}
