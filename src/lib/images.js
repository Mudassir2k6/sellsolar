const MAX_LISTING_PHOTOS = 10;
const MAX_EDGE = 1280;
const JPEG_QUALITY = 0.72;

export function listingImages(listing) {
  const extras = Array.isArray(listing?.image_urls)
    ? listing.image_urls.filter((url) => typeof url === 'string' && url.trim())
    : [];
  const cover = typeof listing?.image_url === 'string' && listing.image_url.trim() ? listing.image_url.trim() : '';
  const merged = cover ? [cover, ...extras.filter((url) => url !== cover)] : extras;
  return [...new Set(merged)].slice(0, MAX_LISTING_PHOTOS);
}

export function optimizeListingImageUrl(url, width = 480) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (s === '/og-image.jpg' || s === '/og-image.png') return '/og-image.webp';
  if (s.includes('images.unsplash.com')) {
    let out = s.includes('w=') ? s.replace(/([?&])w=\d+/g, `$1w=${width}`) : `${s}${s.includes('?') ? '&' : '?'}w=${width}`;
    if (!out.includes('fm=webp')) out += '&fm=webp';
    return out;
  }
  return s;
}

export function compressImageFile(file, { maxEdge = MAX_EDGE, quality = JPEG_QUALITY } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please choose image files only (JPG, PNG, or WebP).'));
      return;
    }
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);
    const timer = setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Image processing timed out.'));
    }, 10000);
    img.onload = () => {
      const scale = Math.min(1, maxEdge / img.width, maxEdge / img.height);
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        clearTimeout(timer);
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not compress this image.'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      let mime = 'image/webp';
      let ext = 'webp';
      try {
        if (!canvas.toDataURL('image/webp').startsWith('data:image/webp')) {
          mime = 'image/jpeg';
          ext = 'jpg';
        }
      } catch {
        mime = 'image/jpeg';
        ext = 'jpg';
      }
      const encode = (q) =>
        new Promise((done) => {
          canvas.toBlob((blob) => done(blob), mime, q);
        });
      (async () => {
        let blob = await encode(quality);
        if (blob && blob.size > 1.4 * 1024 * 1024) {
          blob = await encode(0.55);
        }
        clearTimeout(timer);
        URL.revokeObjectURL(objectUrl);
        if (!blob) {
          reject(new Error('Could not compress this image.'));
          return;
        }
        resolve(new File([blob], `${Date.now()}.${ext}`, { type: mime }));
      })().catch((err) => {
        clearTimeout(timer);
        URL.revokeObjectURL(objectUrl);
        reject(err);
      });
    };
    img.onerror = () => {
      clearTimeout(timer);
      URL.revokeObjectURL(objectUrl);
      reject(new Error('This image could not be read.'));
    };
    img.src = objectUrl;
  });
}

export function listingCover(listing) {
  return listingImages(listing)[0] || '';
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function uploadListingPhotos(supabase, userId, files) {
  const selected = Array.from(files || []).slice(0, MAX_LISTING_PHOTOS);
  if (!selected.length) return [];
  const urls = [];

  for (let i = 0; i < selected.length; i += 1) {
    try {
      const compressed = await compressImageFile(selected[i]);
      const isWebp = compressed.type === 'image/webp';
      if (supabase && userId) {
        const path = `${userId}/${Date.now()}-${i}.${isWebp ? 'webp' : 'jpg'}`;
        const uploadResult = await Promise.race([
          supabase.storage.from('listing-images').upload(path, compressed, {
            cacheControl: '3600',
            contentType: compressed.type || 'image/jpeg',
            upsert: false,
          }),
          new Promise((resolve) =>
            setTimeout(() => resolve({ error: new Error('Storage upload timed out') }), 12000)
          ),
        ]);
        const { error } = uploadResult || {};
        if (!error) {
          const { data } = supabase.storage.from('listing-images').getPublicUrl(path);
          if (data?.publicUrl) {
            urls.push(data.publicUrl);
            continue;
          }
        } else {
          console.warn('Storage upload notice:', error.message || error);
        }
      }
      // Compact fallback Data URL (keep payload lightweight so DB insert never fails)
      const compact = await compressImageFile(selected[i], { maxEdge: 880, quality: 0.56 });
      if (compact.size <= 350 * 1024) {
        const dataUrl = await fileToDataUrl(compact);
        urls.push(dataUrl);
      }
    } catch (err) {
      console.warn('Image compression/upload notice:', err);
      if (selected[i]?.size && selected[i].size <= 350 * 1024) {
        try {
          const dataUrl = await fileToDataUrl(selected[i]);
          urls.push(dataUrl);
        } catch {}
      }
    }
  }
  return urls;
}

export { MAX_LISTING_PHOTOS };
