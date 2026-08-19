export type Camera = {
  x: number;
  y: number;
  scale: number;
};

export const MIN_SCALE = 8;
export const MAX_SCALE = 250;
export const DEFAULT_SCALE = 48;
export const ARROW_PAN_PX = 80;

const WHEEL_LINE_TO_PX = 16;
const WHEEL_PAGE_TO_PX = 400;
const WHEEL_ZOOM_FACTOR = 1.1;
const WHEEL_PX_PER_ZOOM_STEP = 100;

export function createDefaultCamera(): Camera {
  return { x: 0, y: 0, scale: DEFAULT_SCALE };
}

export function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

export function pan(camera: Camera, dxPx: number, dyPx: number): Camera {
  return {
    x: camera.x - dxPx / camera.scale,
    y: camera.y - dyPx / camera.scale,
    scale: camera.scale,
  };
}

export function screenToWorld(
  camera: Camera,
  screenX: number,
  screenY: number,
  viewportWidth: number,
  viewportHeight: number,
): { x: number; y: number } {
  return {
    x: camera.x + (screenX - viewportWidth / 2) / camera.scale,
    y: camera.y + (screenY - viewportHeight / 2) / camera.scale,
  };
}

export function zoomAt(
  camera: Camera,
  screenX: number,
  screenY: number,
  viewportWidth: number,
  viewportHeight: number,
  scaleFactor: number,
): Camera {
  const world = screenToWorld(camera, screenX, screenY, viewportWidth, viewportHeight);
  const scale = clampScale(camera.scale * scaleFactor);
  return {
    x: world.x - (screenX - viewportWidth / 2) / scale,
    y: world.y - (screenY - viewportHeight / 2) / scale,
    scale,
  };
}

export function visibleWorldBounds(
  camera: Camera,
  viewportWidth: number,
  viewportHeight: number,
): { minX: number; minY: number; maxX: number; maxY: number } {
  const halfW = viewportWidth / (2 * camera.scale);
  const halfH = viewportHeight / (2 * camera.scale);
  return {
    minX: camera.x - halfW,
    maxX: camera.x + halfW,
    minY: camera.y - halfH,
    maxY: camera.y + halfH,
  };
}

export function scaleFactorFromWheel(deltaY: number, deltaMode: number): number {
  let pixels = deltaY;
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) {
    pixels *= WHEEL_LINE_TO_PX;
  } else if (deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    pixels *= WHEEL_PAGE_TO_PX;
  }
  return WHEEL_ZOOM_FACTOR ** (-pixels / WHEEL_PX_PER_ZOOM_STEP);
}
