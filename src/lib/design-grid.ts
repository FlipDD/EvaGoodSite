/** Max images per row in the design grid */
export const DESIGN_COLUMN_COUNT = 2;

export const DESIGN_GRID_GAP_PX = 4;

/** Each scroll row targets ~half the viewport so two rows are visible at once */
export const DESIGN_ROW_VIEWPORT_RATIO = 0.5;

export function chunkIntoRows<T>(
  items: T[],
  columns = DESIGN_COLUMN_COUNT
): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }
  return rows;
}

/**
 * Largest uniform image height (px) for a row so every image fits without
 * exceeding row height or total available width.
 */
export function maxImageHeightForRow(
  aspects: number[],
  rowHeightPx: number,
  availableWidthPx: number,
  gapPx = DESIGN_GRID_GAP_PX
): number {
  if (aspects.length === 0 || rowHeightPx <= 0 || availableWidthPx <= 0) {
    return 0;
  }

  const totalGap = Math.max(0, aspects.length - 1) * gapPx;
  const sumAspect = aspects.reduce((sum, aspect) => sum + aspect, 0);
  const heightFromWidth = (availableWidthPx - totalGap) / sumAspect;

  return Math.max(0, Math.floor(Math.min(rowHeightPx, heightFromWidth)));
}

export function loadImageAspectRatio(src: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => {
      if (img.naturalHeight === 0) {
        reject(new Error(`Invalid image dimensions: ${src}`));
        return;
      }
      resolve(img.naturalWidth / img.naturalHeight);
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}
