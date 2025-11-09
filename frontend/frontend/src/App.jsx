import React, { useRef, useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(2);
  const [paths, setPaths] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [tool, setTool] = useState("pen");

  // Initialize canvas context
  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = 600;
    canvas.height = 400;

    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = penColor;
    ctx.lineWidth = lineWidth;
    ctxRef.current = ctx;

    const fillCanvas = ctx;
    fillCanvas.fillStyle = "white"; // white background
    fillCanvas.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  // Update brush dynamically
  useEffect(() => {
    if (ctxRef.current) {
      ctxRef.current.strokeStyle = penColor;
      ctxRef.current.lineWidth = lineWidth;
    }
  }, [penColor, lineWidth]);

  // Start Drawing
  const handleDown = (e) => {
    const { offsetX, offsetY } = e.nativeEvent;
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  // Draw Line
  const handleMove = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = e.nativeEvent;
    ctxRef.current.lineTo(offsetX, offsetY);
    ctxRef.current.stroke();
  };

  // Stop Drawing
  const handleUp = () => {
    if (!isDrawing) return;
    ctxRef.current.closePath();
    setIsDrawing(false);
    saveState();
  };

  // Save Canvas State for Undo/Redo
  const saveState = () => {
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL();
    setPaths((prev) => [...prev, dataUrl]);
    setRedoStack([]);
  };

  // Undo
  const handleUndo = () => {
    if (paths.length === 0) return;
    const newPaths = [...paths];
    const last = newPaths.pop();
    setRedoStack((r) => [...r, last]);
    redrawCanvas(newPaths);
    setPaths(newPaths);
  };

  // Redo
  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const restored = redoStack[redoStack.length - 1];
    const newRedo = redoStack.slice(0, -1);
    const newPaths = [...paths, restored];
    redrawCanvas(newPaths);
    setRedoStack(newRedo);
    setPaths(newPaths);
  };

  // Redraw from paths
  const redrawCanvas = (dataUrls) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    const img = new Image();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (dataUrls.length === 0) return;
    img.src = dataUrls[dataUrls.length - 1];
    img.onload = () => ctx.drawImage(img, 0, 0);
  };

  // Clear Canvas
  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setPaths([]);
    setRedoStack([]);
  };

  // Save Image
  const handleSave = async (format) => {
    const canvas = canvasRef.current;
    let mimeType;
    if (format === "png") mimeType = "image/png";
    else if (format === "jpg") mimeType = "image/jpeg";
    else mimeType = "application/pdf"; // backend handles PDF

    const dataUrl = canvas.toDataURL(mimeType);

    try {
      const res = await axios.post("http://localhost:4000/save-signature", {
        image: dataUrl,
        format,
      });
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Error saving file!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <h1 className="text-3xl font-semibold mb-4 text-gray-800">
        ✍️ Digital Signature Pad
      </h1>

      <div className="border-4 border-gray-400 rounded-xl bg-white shadow-xl">
        <canvas
          ref={canvasRef}
          onMouseDown={handleDown}
          onMouseMove={handleMove}
          onMouseUp={handleUp}
          onMouseLeave={handleUp}
          className="rounded-xl"
          style={{ touchAction: "none" }}
        />
      </div>

      <div className="flex flex-wrap gap-3 mt-6 items-center justify-center">
        <button
          onClick={handleUndo}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
        >
          Undo
        </button>

        <button
          onClick={handleRedo}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
        >
          Redo
        </button>

        <button
          onClick={handleClear}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition"
        >
          Clear
        </button>

        <input
          type="color"
          value={penColor}
          onChange={(e) => setPenColor(e.target.value)}
          className="w-10 h-10 rounded-md border border-gray-400 cursor-pointer"
        />

        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={lineWidth}
          onChange={(e) => setLineWidth(parseInt(e.target.value))}
          className="w-32 accent-blue-500"
        />

        <button
          onClick={() => setTool(tool === "pen" ? "eraser" : "pen")}
          className={`px-4 py-2 rounded-lg ${
            tool === "pen"
              ? "bg-blue-600 text-white hover:bg-blue-500"
              : "bg-gray-600 text-white hover:bg-gray-500"
          } transition`}
        >
          {tool === "pen" ? "Pen" : "Eraser"}
        </button>

        <button
          onClick={() => handleSave("png")}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition"
        >
          Save PNG
        </button>

        <button
          onClick={() => handleSave("jpg")}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition"
        >
          Save JPG
        </button>

        <button
          onClick={() => handleSave("pdf")}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition"
        >
          Save PDF
        </button>
      </div>
    </div>
  );
}
