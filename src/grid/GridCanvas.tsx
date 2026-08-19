import { useEffect, useRef } from "react";
import {
  ARROW_PAN_PX,
  createDefaultCamera,
  pan,
  scaleFactorFromWheel,
  zoomAt,
  type Camera,
} from "./camera.ts";
import { renderGrid } from "./renderGrid.ts";

const MOUSE_BUTTON_LEFT = 0;
const MOUSE_BUTTON_MIDDLE = 1;

export default function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cameraRef = useRef<Camera>(createDefaultCamera());
  const spaceHeldRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const viewport = () => {
      const rect = canvas.getBoundingClientRect();
      return {
        width: rect.width,
        height: rect.height,
        dpr: window.devicePixelRatio || 1,
      };
    };

    const syncBackingStore = () => {
      const { width, height, dpr } = viewport();
      const backingWidth = Math.max(1, Math.round(width * dpr));
      const backingHeight = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== backingWidth) canvas.width = backingWidth;
      if (canvas.height !== backingHeight) canvas.height = backingHeight;
    };

    const draw = () => {
      const { width, height, dpr } = viewport();
      renderGrid(ctx, cameraRef.current, width, height, dpr);
    };

    const updateCursor = () => {
      if (dragRef.current) {
        canvas.style.cursor = "grabbing";
      } else if (spaceHeldRef.current) {
        canvas.style.cursor = "grab";
      } else {
        canvas.style.cursor = "default";
      }
    };

    const handleResize = () => {
      syncBackingStore();
      draw();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const isMiddle = event.button === MOUSE_BUTTON_MIDDLE;
      const isLeft = event.button === MOUSE_BUTTON_LEFT;
      if (!isMiddle && !isLeft) return;
      if (isMiddle) event.preventDefault();
      dragRef.current = {
        pointerId: event.pointerId,
        lastX: event.clientX,
        lastY: event.clientY,
      };
      canvas.setPointerCapture(event.pointerId);
      updateCursor();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      cameraRef.current = pan(cameraRef.current, dx, dy);
      draw();
    };

    const handleEndDrag = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      dragRef.current = null;
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
      updateCursor();
    };

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const { width, height } = viewport();
      const rect = canvas.getBoundingClientRect();
      cameraRef.current = zoomAt(
        cameraRef.current,
        event.clientX - rect.left,
        event.clientY - rect.top,
        width,
        height,
        scaleFactorFromWheel(event.deltaY, event.deltaMode),
      );
      draw();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        if (!spaceHeldRef.current) {
          spaceHeldRef.current = true;
          updateCursor();
        }
        return;
      }

      let dx = 0;
      if (event.key === "ArrowLeft") {
        dx = ARROW_PAN_PX;
      } else if (event.key === "ArrowRight") {
        dx = -ARROW_PAN_PX;
      }

      let dy = 0;
      if (event.key === "ArrowUp") {
        dy = ARROW_PAN_PX;
      } else if (event.key === "ArrowDown") {
        dy = -ARROW_PAN_PX;
      }
      if (dx === 0 && dy === 0) return;
      event.preventDefault();
      cameraRef.current = pan(cameraRef.current, dx, dy);
      draw();
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      spaceHeldRef.current = false;
      updateCursor();
    };

    const handleBlur = () => {
      spaceHeldRef.current = false;
      updateCursor();
    };

    const handleLostPointerCapture = () => {
      dragRef.current = null;
      updateCursor();
    };

    const handleContextMenu = (event: Event) => {
      event.preventDefault();
    };

    const handlePreventMiddleAutoscroll = (event: MouseEvent) => {
      if (event.button === MOUSE_BUTTON_MIDDLE) event.preventDefault();
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(canvas);

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handleEndDrag);
    canvas.addEventListener("pointercancel", handleEndDrag);
    canvas.addEventListener("lostpointercapture", handleLostPointerCapture);
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    canvas.addEventListener("contextmenu", handleContextMenu);
    canvas.addEventListener("auxclick", handlePreventMiddleAutoscroll);
    canvas.addEventListener("mousedown", handlePreventMiddleAutoscroll);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handleEndDrag);
      canvas.removeEventListener("pointercancel", handleEndDrag);
      canvas.removeEventListener("lostpointercapture", handleLostPointerCapture);
      canvas.removeEventListener("wheel", handleWheel);
      canvas.removeEventListener("contextmenu", handleContextMenu);
      canvas.removeEventListener("auxclick", handlePreventMiddleAutoscroll);
      canvas.removeEventListener("mousedown", handlePreventMiddleAutoscroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="grid-canvas" />;
}
