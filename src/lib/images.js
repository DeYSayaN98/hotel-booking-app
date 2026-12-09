/** Shrinks an uploaded image file to a compact JPEG data URL for client preview/fallback. */
export function fileToDataUrl(file, maxSize = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No image file selected.'));

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const largestSide = Math.max(img.width, img.height) || 1;
        const scale = Math.min(1, maxSize / largestSide);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          return reject(new Error('Could not initialize image canvas.'));
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('That file is not a readable image.'));
    };

    img.src = url;
  });
}
