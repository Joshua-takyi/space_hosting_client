const UPLOAD_SEGMENT = "/image/upload/";

export default function cloudinaryLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
    const idx = src.indexOf(UPLOAD_SEGMENT);
    if (src.includes("res.cloudinary.com") && idx !== -1) {
        const base = src.slice(0, idx + UPLOAD_SEGMENT.length);
        const rest = src.slice(idx + UPLOAD_SEGMENT.length);
        return `${base}w_${width},q_${quality ?? 75},f_auto/${rest}`;
    }

    // Non-Cloudinary: serve the URL as-is (Unsplash/Pexels already carry their own params)
    return src;
}
