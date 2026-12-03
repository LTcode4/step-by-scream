import { domToCanvas } from 'modern-screenshot';

const probeFile = () => new File([new Uint8Array(1)], 'probe.png', { type: 'image/png' });

export function canShareImage() {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) return false;
  try {
    return navigator.canShare({ files: [probeFile()] });
  } catch {
    return false;
  }
}

export async function captureTop(el: HTMLElement, cutY: number, name: string) {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const full = await domToCanvas(el, {
    scale,
    backgroundColor: '#000000',
    onCloneEachNode: (node) => {
      if (node instanceof HTMLElement && node.hasAttribute('data-no-shot')) {
        node.style.visibility = 'hidden';
      }
    },
  });
  const h = Math.max(1, Math.round(Math.min(cutY, el.clientHeight) * scale));
  const out = document.createElement('canvas');
  out.width = full.width;
  out.height = h;
  out.getContext('2d')?.drawImage(full, 0, 0, full.width, h, 0, 0, full.width, h);
  const blob = await new Promise<Blob | null>((resolve) => {
    out.toBlob(resolve, 'image/png');
  });
  if (!blob) throw new Error('capture failed');
  return new File([blob], name, { type: 'image/png' });
}

export async function shareImage(file: File, text: string, url: string) {
  try {
    await navigator.share({ files: [file], text: `${text}\n${url}` });
    return true;
  } catch {
    return false;
  }
}
