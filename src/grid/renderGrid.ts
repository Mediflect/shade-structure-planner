import { type Camera, visibleWorldBounds } from "./camera.ts";

const BACKGROUND = "#f6f5f2";
const GRID_LINE = "#d5d2cc";
const ORIGIN_LINE = "#8a8680";
const GRID_LINE_WIDTH = 1;
const ORIGIN_LINE_WIDTH = 1.5;
const CRISP_LINE_OFFSET = 0.5;

export function renderGrid(
  ctx: CanvasRenderingContext2D,
  camera: Camera,
  cssWidth: number,
  cssHeight: number,
  dpr: number,
): void {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = BACKGROUND;
  ctx.fillRect(0, 0, cssWidth, cssHeight);

  const bounds = visibleWorldBounds(camera, cssWidth, cssHeight);
  const startX = Math.floor(bounds.minX);
  const endX = Math.ceil(bounds.maxX);
  const startY = Math.floor(bounds.minY);
  const endY = Math.ceil(bounds.maxY);

  ctx.beginPath();
  ctx.strokeStyle = GRID_LINE;
  ctx.lineWidth = GRID_LINE_WIDTH;
  for (let x = startX; x <= endX; x++) {
    if (x === 0) continue;
    const sx = Math.round((x - camera.x) * camera.scale + cssWidth / 2) + CRISP_LINE_OFFSET;
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, cssHeight);
  }
  for (let y = startY; y <= endY; y++) {
    if (y === 0) continue;
    const sy = Math.round((y - camera.y) * camera.scale + cssHeight / 2) + CRISP_LINE_OFFSET;
    ctx.moveTo(0, sy);
    ctx.lineTo(cssWidth, sy);
  }
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = ORIGIN_LINE;
  ctx.lineWidth = ORIGIN_LINE_WIDTH;
  const originX = (0 - camera.x) * camera.scale + cssWidth / 2;
  const originY = (0 - camera.y) * camera.scale + cssHeight / 2;
  ctx.moveTo(originX, 0);
  ctx.lineTo(originX, cssHeight);
  ctx.moveTo(0, originY);
  ctx.lineTo(cssWidth, originY);
  ctx.stroke();
}
