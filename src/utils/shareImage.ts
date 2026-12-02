import { domToCanvas } from 'modern-screenshot';

export async function captureShareImage(target: HTMLElement, cropHeight: number) {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const full = await domToCanvas(target, {
    scale,
    backgroundColor: '#000000',
    filter: (node) => !(node instanceof Element && node.classList.contains('no-shot')),
  });
  const canvas = document.createElement('canvas');
  canvas.width = full.width;
  canvas.height = Math.min(full.height, Math.round(cropHeight * scale));
  canvas.getContext('2d')?.drawImage(full, 0, 0);
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png');
  });
  if (!blob) throw new Error('share image encode failed');
  return new File([blob], 'step-by-scream.png', { type: 'image/png' });
}
