"use client";

import { useRef, useState, type ChangeEvent } from "react";

import {
  ReactSketchCanvas,
  type ReactSketchCanvasRef,
} from "react-sketch-canvas";

import { Button } from "@/components/ui/button";
import { Eraser, Pen, Redo, RotateCcw, Save, Undo } from "lucide-react";
import { Slider } from "./ui/slider";

export default function Canvas() {
  const colorInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<ReactSketchCanvasRef>(null);
  const lastPathIndexRef = useRef(0);
  const [strokeColor, setStrokeColor] = useState("#a855f7");
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [eraseMode, setEraseMode] = useState(false);
  const [eraserWidth, setEraserWidth] = useState(12);

  async function handleCanvasChange() {
    const paths = await canvasRef.current?.exportPaths();
    if (!paths) return;

    const newPaths = paths.slice(lastPathIndexRef.current);

    newPaths.forEach((path) => {
      console.log("New stroke:", path);

      path.paths.forEach((point) => {
        console.log("Point:", point.x, point.y);
      });
    });

    lastPathIndexRef.current = paths.length;
  }

  function handleStrokeColorChange(event: ChangeEvent<HTMLInputElement>) {
    setStrokeColor(event.target.value);
    console.log(strokeColor);
  }

  function handleEraserClick() {
    setEraseMode(true);
    canvasRef.current?.eraseMode(true);
  }

  function handlePenClick() {
    setEraseMode(false);
    canvasRef.current?.eraseMode(false);
  }

  function handleUndoClick() {
    canvasRef.current?.undo();
  }

  function handleRedoClick() {
    canvasRef.current?.redo();
  }

  function handleClearClick() {
    canvasRef.current?.clearCanvas();
  }

  async function handleSave() {
    const dataURL = await canvasRef.current?.exportImage("png");
    if (dataURL) {
      const link = Object.assign(document.createElement("a"), {
        href: dataURL,
        style: { display: "none" },
        download: "sketch.png",
      });

      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  }

  return (
    <div className="mt-6 flex max-w-5xl flex-col items-center">
      <ReactSketchCanvas
        width="100%"
        height="430px"
        ref={canvasRef}
        strokeColor={strokeColor}
        strokeWidth={strokeWidth}
        eraserWidth={eraserWidth}
        canvasColor="transparent"
        className="!rounded-2xl border border-zinc-200 dark:border-zinc-800"
        onChange={handleCanvasChange}
      />

      <div className="mt-4 flex w-full flex-col gap-3 md:flex-row justify-center md:items-center md:gap-x-3">
        <div className="flex w-full items-center gap-3 md:w-auto">
          <span className="text-xs text-muted-foreground shrink-0">Size</span>
          <Slider
            value={[strokeWidth]}
            onValueChange={([value]) => {
              setStrokeWidth(value);
              setEraserWidth(value);
            }}
            min={1}
            max={20}
            step={1}
            className="flex-1 md:w-32"
          />
          <div
            className="shrink-0 rounded-full border"
            style={{
              width: strokeWidth,
              height: strokeWidth,
              backgroundColor: strokeColor,
            }}
          />
        </div>

        <Button
          size="icon"
          type="button"
          onClick={() => colorInputRef.current?.click()}
          style={{ backgroundColor: strokeColor }}
        >
          <input
            type="color"
            ref={colorInputRef}
            className="sr-only"
            value={strokeColor}
            onChange={handleStrokeColorChange}
          />
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            disabled={!eraseMode}
            onClick={handlePenClick}
          >
            <Pen size={16} />
          </Button>
          <Button
            size="icon"
            variant="outline"
            disabled={eraseMode}
            onClick={handleEraserClick}
          >
            <Eraser size={16} />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="icon" variant="outline" onClick={handleUndoClick}>
            <Undo size={16} />
          </Button>
          <Button size="icon" variant="outline" onClick={handleRedoClick}>
            <Redo size={16} />
          </Button>
          <Button size="icon" variant="outline" onClick={handleClearClick}>
            <RotateCcw size={16} />
          </Button>
          <Button size="icon" variant="outline" onClick={handleSave}>
            <Save size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
