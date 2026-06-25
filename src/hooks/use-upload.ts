"use client";

import { useCallback, useRef, useState } from "react";
import { apiClient } from "@/lib/api/client";

// ─── Types ───────────────────────────────────────────────────────────────────

export type UploadResourceType = "image" | "video";

export interface UploadProgress {
    /** 0–100 */
    percent: number;
    done: boolean;
    error: string | null;
}

export interface UploadResult {
    url: string;
    publicId: string;
    /** bytes */
    size: number;
}

interface SignResponse {
    signature: string;
    timestamp: number;
    api_key: string;
    cloud_name: string;
    folder: string;
    tags: string;
}

// ─── Core upload function ─────────────────────────────────────────────────────

/**
 * Requests a Cloudinary signature from our backend, then uploads the file
 * directly to Cloudinary using XHR (so we can track progress).
 * The browser-to-Cloudinary path eliminates the server-as-middleman bottleneck
 * that caused 1-2 minute venue creation times.
 */
export async function uploadDirect(
    file: File,
    folder: string,
    resourceType: UploadResourceType,
    onProgress: (pct: number) => void,
): Promise<UploadResult> {
    // 1. Get a short-lived Cloudinary signature from our backend
    const { data: sign } = await apiClient.post<SignResponse>("/api/v1/uploads/sign", {
        folder,
        resource_type: resourceType,
    });

    // 2. Build the multipart payload Cloudinary expects
    const fd = new FormData();
    fd.append("file", file);
    fd.append("api_key", sign.api_key);
    fd.append("timestamp", String(sign.timestamp));
    fd.append("signature", sign.signature);
    fd.append("folder", sign.folder);
    fd.append("tags", sign.tags);

    const endpoint = `https://api.cloudinary.com/v1_1/${sign.cloud_name}/${resourceType}/upload`;

    // 3. Upload with XHR so we can stream progress to the UI
    return new Promise<UploadResult>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", endpoint);

        xhr.upload.addEventListener("progress", (e) => {
            if (e.lengthComputable) {
                onProgress(Math.round((e.loaded / e.total) * 100));
            }
        });

        xhr.addEventListener("load", () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                const body = JSON.parse(xhr.responseText) as {
                    secure_url: string;
                    public_id: string;
                    bytes: number;
                };
                onProgress(100);
                resolve({ url: body.secure_url, publicId: body.public_id, size: body.bytes });
            } else {
                reject(new Error(`Cloudinary upload failed (${xhr.status})`));
            }
        });

        xhr.addEventListener("error", () => reject(new Error("Network error during upload")));
        xhr.addEventListener("abort", () => reject(new Error("Upload cancelled")));

        xhr.send(fd);
    });
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export interface UploadSlot {
    progress: UploadProgress;
    result: UploadResult | null;
}

/**
 * Manages concurrent direct-to-Cloudinary uploads for a set of files.
 * Returns per-file progress state and a function to kick off all uploads.
 *
 * Usage:
 *   const { slots, upload } = useDirectUpload(files, "venues/gallery", "image")
 *   await upload()   // uploads all, populates slots[i].result
 */
export function useDirectUpload(
    files: File[],
    folder: string,
    resourceType: UploadResourceType,
) {
    const [slots, setSlots] = useState<UploadSlot[]>(() =>
        files.map(() => ({ progress: { percent: 0, done: false, error: null }, result: null })),
    );

    // Keep a ref so upload() always sees the latest files list without
    // needing to be re-created when files change.
    const filesRef = useRef(files);
    filesRef.current = files;

    const setSlot = useCallback((idx: number, patch: Partial<UploadSlot>) => {
        setSlots((prev) => {
            const next = [...prev];
            next[idx] = { ...next[idx], ...patch };
            return next;
        });
    }, []);

    const upload = useCallback(async (): Promise<UploadResult[]> => {
        const currentFiles = filesRef.current;

        // Reset slots to match current file list
        setSlots(currentFiles.map(() => ({ progress: { percent: 0, done: false, error: null }, result: null })));

        const results = await Promise.all(
            currentFiles.map((file, idx) =>
                uploadDirect(
                    file,
                    folder,
                    resourceType,
                    (pct) => setSlot(idx, { progress: { percent: pct, done: pct === 100, error: null } }),
                ).then(
                    (res) => {
                        setSlot(idx, { result: res, progress: { percent: 100, done: true, error: null } });
                        return res;
                    },
                    (err: Error) => {
                        setSlot(idx, { progress: { percent: 0, done: false, error: err.message } });
                        throw err;
                    },
                ),
            ),
        );

        return results;
    }, [folder, resourceType, setSlot]);

    return { slots, upload };
}
