const FALLBACK_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4f46e5"/>
      <stop offset="1" stop-color="#7c3aed"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#g)"/>
  <circle cx="960" cy="220" r="140" fill="rgba(255,255,255,0.10)"/>
  <circle cx="240" cy="620" r="180" fill="rgba(255,255,255,0.08)"/>
  <text x="50%" y="50%" fill="rgba(255,255,255,0.92)" font-size="52" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial" text-anchor="middle" dominant-baseline="middle">
    PropertyX
  </text>
  <text x="50%" y="58%" fill="rgba(255,255,255,0.78)" font-size="22" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial" text-anchor="middle" dominant-baseline="middle">
    Image unavailable
  </text>
</svg>
`.trim();

export const DEFAULT_PROPERTY_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  FALLBACK_SVG
)}`;

export function applyImageFallback(img: HTMLImageElement) {
  // Prevent infinite onError loops if fallback fails for any reason.
  img.onerror = null;
  img.src = DEFAULT_PROPERTY_IMAGE;
}

