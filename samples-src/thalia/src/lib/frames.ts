/**
 * Off-thread ImageBitmap frame streamer with a bounded GPU bitmap window.
 *
 * Raw WebP Blobs (~35 KB each, ~17 MB total for all 481 frames) stay resident in RAM,
 * while a sliding window around the active playhead (+ pinned hold keyframes) is decoded
 * asynchronously via createImageBitmap() off the main thread. This prevents Chrome from
 * evicting decoded buffers and synchronously re-decoding WebP frames during scrubbing.
 */

export const FRAME_COUNT = 481;
export const FPS = 24;
export const DURATION = (FRAME_COUNT - 1) / FPS;

export type FrameSet = 'd' | 'm';

export const frameUrl = (set: FrameSet, i: number) =>
  `${import.meta.env.BASE_URL}frames/${set}/c${String(i + 1).padStart(3, '0')}.webp`;

function loadOrder(count: number, priority: number[]): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i < 0 || i >= count || seen.has(i)) return;
    seen.add(i);
    order.push(i);
  };
  priority.forEach(push);
  for (let stride = 32; stride >= 1; stride /= 2) {
    for (let i = 0; i < count; i += stride) push(i);
  }
  push(count - 1);
  return order;
}

export type FrameSource = ImageBitmap | HTMLImageElement;

export interface FrameStore {
  getNearest: (index: number) => FrameSource | undefined;
  prefetchAround: (index: number) => void;
  destroy: () => void;
}

const supportsBitmap = typeof createImageBitmap === 'function';

function decodeFallbackImg(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

export function createFrameStore(
  set: FrameSet,
  priority: number[],
  onLoadedCount: (loaded: number) => void,
  onBitmapReady: () => void,
): FrameStore {
  const blobs: (Blob | undefined)[] = new Array(FRAME_COUNT);
  const bitmaps: (FrameSource | undefined)[] = new Array(FRAME_COUNT);
  const decoding = new Set<number>();
  const pinned = new Set<number>();

  // Pin hold frames + every 16th frame so fast jumps always have an instant GPU bitmap.
  priority.forEach((p) => {
    if (p >= 0 && p < FRAME_COUNT) pinned.add(p);
  });
  for (let i = 0; i < FRAME_COUNT; i += 16) pinned.add(i);
  pinned.add(FRAME_COUNT - 1);

  const maxBitmaps = set === 'm' ? 68 : 96;
  let bitmapCount = 0;
  let loadedCount = 0;
  let currentCenter = 0;
  let destroyed = false;

  const evictIfNeeded = () => {
    while (bitmapCount > maxBitmaps) {
      let farthestIdx = -1;
      let farthestDist = -1;
      for (let i = 0; i < FRAME_COUNT; i++) {
        if (!bitmaps[i] || pinned.has(i)) continue;
        const d = Math.abs(i - currentCenter);
        if (d > farthestDist) {
          farthestDist = d;
          farthestIdx = i;
        }
      }
      if (farthestIdx === -1) break;
      const old = bitmaps[farthestIdx];
      bitmaps[farthestIdx] = undefined;
      bitmapCount--;
      if (old && 'close' in old && typeof old.close === 'function') {
        old.close();
      }
    }
  };

  const ensureDecoded = (i: number) => {
    if (destroyed || i < 0 || i >= FRAME_COUNT) return;
    if (bitmaps[i] || decoding.has(i)) return;
    const blob = blobs[i];
    if (!blob) return;

    decoding.add(i);
    const p = supportsBitmap ? createImageBitmap(blob) : decodeFallbackImg(blob);
    p.then((bmp) => {
      decoding.delete(i);
      if (destroyed) {
        if ('close' in bmp && typeof bmp.close === 'function') bmp.close();
        return;
      }
      if (!bitmaps[i]) {
        bitmaps[i] = bmp;
        bitmapCount++;
        evictIfNeeded();
      } else if ('close' in bmp && typeof bmp.close === 'function') {
        bmp.close();
      }
      onBitmapReady();
    }).catch(() => {
      decoding.delete(i);
    });
  };

  const prefetchAround = (center: number) => {
    currentCenter = center;
    // Decode nearest frames outward so immediate neighbours appear first.
    ensureDecoded(center);
    for (let d = 1; d <= 22; d++) {
      ensureDecoded(center + d);
      ensureDecoded(center - d);
    }
  };

  const fetchOne = async (i: number) => {
    const res = await fetch(frameUrl(set, i));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    if (destroyed) return;
    blobs[i] = blob;
    loadedCount++;
    onLoadedCount(loadedCount);
    if (pinned.has(i) || Math.abs(i - currentCenter) <= 22) {
      ensureDecoded(i);
    }
  };

  const queue = loadOrder(FRAME_COUNT, priority);
  const worker = async () => {
    while (!destroyed && queue.length) {
      const i = queue.shift()!;
      try {
        await fetchOne(i);
      } catch {
        // Neighbour frame covers any failed fetch cleanly.
      }
    }
  };

  // Fetch and decode hero frame alone first for instant first paint.
  const first = queue.shift()!;
  fetchOne(first)
    .catch(() => {})
    .finally(() => {
      for (let k = 0; k < 4; k++) void worker();
    });

  return {
    getNearest(i: number) {
      if (bitmaps[i]) return bitmaps[i];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (i - d >= 0 && bitmaps[i - d]) return bitmaps[i - d];
        if (i + d < FRAME_COUNT && bitmaps[i + d]) return bitmaps[i + d];
      }
      return undefined;
    },
    prefetchAround,
    destroy() {
      destroyed = true;
      for (let i = 0; i < FRAME_COUNT; i++) {
        const b = bitmaps[i];
        if (b && 'close' in b && typeof b.close === 'function') b.close();
        bitmaps[i] = undefined;
        blobs[i] = undefined;
      }
    },
  };
}
