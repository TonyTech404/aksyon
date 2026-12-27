/**
 * Client-side image optimizer tailored for Cloudflare R2 free/low-cost limits:
 * - Resizes down to max 1280px longest side
 * - Re-encodes via HTMLCanvasElement (strips all EXIF/GPS/camera metadata automatically!)
 * - Compresses iteratively to strictly <= 250 KB (256,000 bytes) in WebP (with JPEG fallback)
 */

export const MAX_IMAGE_BYTES = 250 * 1024; // 256,000 bytes (250 KB hard cap)

export interface OptimizedImage {
  blob: Blob;
  file: File;
  previewUrl: string;
  originalBytes: number;
  optimizedBytes: number;
  width: number;
  height: number;
  mimeType: 'image/webp' | 'image/jpeg';
  savedPercent: number;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode image file.'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), mimeType, quality));
}

export async function optimizeImageForR2(file: File, maxBytes = MAX_IMAGE_BYTES): Promise<OptimizedImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  const img = await loadImage(file);
  const maxDimensions = [1280, 1024, 840, 720, 560];
  const qualities = [0.82, 0.72, 0.62, 0.52, 0.42, 0.34];

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  // Prefer WebP for smaller R2 footprint; fallback to JPEG if browser cannot encode WebP
  const testCanvas = document.createElement('canvas');
  testCanvas.width = 4;
  testCanvas.height = 4;
  const supportsWebp = testCanvas.toDataURL('image/webp').startsWith('data:image/webp');
  const mimeType: 'image/webp' | 'image/jpeg' = supportsWebp ? 'image/webp' : 'image/jpeg';
  const ext = supportsWebp ? 'webp' : 'jpg';

  let bestBlob: Blob | null = null;
  let bestW = img.naturalWidth;
  let bestH = img.naturalHeight;

  outer: for (const maxDim of maxDimensions) {
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    for (const q of qualities) {
      const blob = await canvasToBlob(canvas, mimeType, q);
      if (!blob) continue;
      bestBlob = blob;
      bestW = width;
      bestH = height;
      if (blob.size <= maxBytes) {
        break outer;
      }
    }
  }

  if (!bestBlob) {
    throw new Error('Failed to compress image.');
  }
  if (bestBlob.size > maxBytes) {
    throw new Error(`Image could not be compressed under ${Math.round(maxBytes / 1024)} KB. Try cropping closer.`);
  }

  const cleanName = file.name.replace(/\.[^.]+$/, '') || 'evidence';
  const outFile = new File([bestBlob], `${cleanName}.${ext}`, { type: mimeType });
  const savedPercent = Math.max(0, Math.round((1 - bestBlob.size / Math.max(1, file.size)) * 100));

  return {
    blob: bestBlob,
    file: outFile,
    previewUrl: URL.createObjectURL(bestBlob),
    originalBytes: file.size,
    optimizedBytes: bestBlob.size,
    width: bestW,
    height: bestH,
    mimeType,
    savedPercent,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
