"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ImageUploadIcon, VideoIcon, Cancel01Icon, Add01Icon, ArrowTurnBackwardIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { QueryError } from "@/components/ui/query-error";
import { useUpdateVenueMedia } from "@/hooks/use-venues";
import type { VenueResponse } from "@/types";

const MAX_GALLERY = 10;
const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp";
const ACCEPTED_VIDEO_TYPES = "video/mp4,video/quicktime";

interface ImageEntry {
    file: File;
    preview: string;
}

interface VenueMediaFormProps {
    venue: VenueResponse;
}

export function VenueMediaForm({ venue }: VenueMediaFormProps) {
    const { mutate: updateMedia, isPending, error } = useUpdateVenueMedia();

    // Current server state — refreshed locally after a successful save
    const [existingThumbnail, setExistingThumbnail] = useState(venue.thumbnail_url ?? null);
    const [existingGallery, setExistingGallery] = useState<string[]>(venue.image_urls ?? []);
    const [existingVideo, setExistingVideo] = useState(venue.video_url ?? null);

    // Pending local changes
    const [newThumbnail, setNewThumbnail] = useState<File | null>(null);
    const [newThumbnailPreview, setNewThumbnailPreview] = useState<string | null>(null);
    const [removeThumbnail, setRemoveThumbnail] = useState(false);

    const [removedImageURLs, setRemovedImageURLs] = useState<string[]>([]);
    const [newGallery, setNewGallery] = useState<ImageEntry[]>([]);

    const [newVideo, setNewVideo] = useState<File | null>(null);
    const [removeVideo, setRemoveVideo] = useState(false);

    useEffect(() => {
        return () => {
            if (newThumbnailPreview) URL.revokeObjectURL(newThumbnailPreview);
            newGallery.forEach(({ preview }) => URL.revokeObjectURL(preview));
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const remainingGallery = existingGallery.filter((u) => !removedImageURLs.includes(u));
    const galleryCount = remainingGallery.length + newGallery.length;
    const hasChanges =
        newThumbnail !== null ||
        removeThumbnail ||
        removedImageURLs.length > 0 ||
        newGallery.length > 0 ||
        newVideo !== null ||
        removeVideo;

    function onThumbnailSelect(file: File) {
        if (newThumbnailPreview) URL.revokeObjectURL(newThumbnailPreview);
        setNewThumbnail(file);
        setNewThumbnailPreview(URL.createObjectURL(file));
        setRemoveThumbnail(false);
    }

    function onThumbnailClear() {
        if (newThumbnailPreview) URL.revokeObjectURL(newThumbnailPreview);
        setNewThumbnail(null);
        setNewThumbnailPreview(null);
    }

    function onGalleryAdd(files: FileList) {
        const incoming = Array.from(files).slice(0, MAX_GALLERY - galleryCount);
        const entries: ImageEntry[] = incoming.map((f) => ({ file: f, preview: URL.createObjectURL(f) }));
        setNewGallery((prev) => [...prev, ...entries]);
    }

    function onNewGalleryRemove(index: number) {
        setNewGallery((prev) => {
            URL.revokeObjectURL(prev[index].preview);
            return prev.filter((_, i) => i !== index);
        });
    }

    function onVideoSelect(file: File) {
        setNewVideo(file);
        setRemoveVideo(false);
    }

    function onSave() {
        const fd = new FormData();
        if (newThumbnail) fd.append("thumbnail", newThumbnail);
        if (removeThumbnail) fd.append("remove_thumbnail", "true");
        newGallery.forEach(({ file }) => fd.append("images", file));
        removedImageURLs.forEach((url) => fd.append("remove_image_urls", url));
        if (newVideo) fd.append("video", newVideo);
        if (removeVideo) fd.append("remove_video", "true");

        updateMedia(
            { id: venue.id, formData: fd },
            {
                onSuccess: (updated) => {
                    toast.success("Media updated successfully!");
                    setExistingThumbnail(updated.thumbnail_url ?? null);
                    setExistingGallery(updated.image_urls ?? []);
                    setExistingVideo(updated.video_url ?? null);
                    onThumbnailClear();
                    setRemoveThumbnail(false);
                    setRemovedImageURLs([]);
                    newGallery.forEach(({ preview }) => URL.revokeObjectURL(preview));
                    setNewGallery([]);
                    setNewVideo(null);
                    setRemoveVideo(false);
                },
                onError: (err) => {
                    toast.error(err.message ?? "Something went wrong. Please try again.");
                },
            }
        );
    }

    return (
        <div className="space-y-6">
            {/* Thumbnail */}
            <div className="space-y-1.5">
                <p className="text-sm font-medium">
                    Thumbnail <span className="text-muted-foreground font-normal text-xs">(shown in search results)</span>
                </p>
                <ThumbnailSlot
                    existingUrl={existingThumbnail}
                    removed={removeThumbnail}
                    newPreview={newThumbnailPreview}
                    onSelect={onThumbnailSelect}
                    onClearNew={onThumbnailClear}
                    onRemoveExisting={() => setRemoveThumbnail(true)}
                    onUndoRemove={() => setRemoveThumbnail(false)}
                />
            </div>

            {/* Gallery */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Gallery images</p>
                    <span className="text-xs text-muted-foreground">
                        {galleryCount}/{MAX_GALLERY}
                    </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {remainingGallery.map((url) => (
                        <div key={url} className="relative aspect-square rounded-xl overflow-hidden border">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={url} alt="Gallery image" className="w-full h-full object-cover" />
                            <button
                                type="button"
                                onClick={() => setRemovedImageURLs((prev) => [...prev, url])}
                                className="absolute top-1 right-1 size-6 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                                aria-label="Remove image"
                            >
                                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} className="text-white" />
                            </button>
                        </div>
                    ))}

                    {newGallery.map(({ preview }, i) => (
                        <div key={preview} className="relative aspect-square rounded-xl overflow-hidden border ring-2 ring-primary/40">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={preview} alt={`New gallery image ${i + 1}`} className="w-full h-full object-cover" />
                            <button
                                type="button"
                                onClick={() => onNewGalleryRemove(i)}
                                className="absolute top-1 right-1 size-6 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                                aria-label="Remove new image"
                            >
                                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} className="text-white" />
                            </button>
                        </div>
                    ))}

                    {galleryCount < MAX_GALLERY && <GalleryAddTile onAdd={onGalleryAdd} />}
                </div>
                {removedImageURLs.length > 0 && (
                    <button
                        type="button"
                        onClick={() => setRemovedImageURLs([])}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={13} strokeWidth={2} />
                        Undo {removedImageURLs.length} removal{removedImageURLs.length > 1 ? "s" : ""}
                    </button>
                )}
            </div>

            {/* Video */}
            <div className="space-y-1.5">
                <p className="text-sm font-medium">
                    Video tour <span className="text-muted-foreground font-normal text-xs">(optional, MP4/MOV, max 100 MB)</span>
                </p>
                <VideoSlot
                    existingUrl={existingVideo}
                    removed={removeVideo}
                    file={newVideo}
                    onSelect={onVideoSelect}
                    onClearNew={() => setNewVideo(null)}
                    onRemoveExisting={() => setRemoveVideo(true)}
                    onUndoRemove={() => setRemoveVideo(false)}
                />
            </div>

            {error && <QueryError error={error} title="Couldn't update media" />}

            <div className="flex justify-end">
                <Button type="button" onClick={onSave} disabled={!hasChanges || isPending} className="min-w-36">
                    {isPending ? "Saving…" : "Save media"}
                </Button>
            </div>
        </div>
    );
}

// ─── Sub-components ────────────────────────────────────────────────────────

function ThumbnailSlot({
    existingUrl,
    removed,
    newPreview,
    onSelect,
    onClearNew,
    onRemoveExisting,
    onUndoRemove,
}: {
    existingUrl: string | null;
    removed: boolean;
    newPreview: string | null;
    onSelect: (file: File) => void;
    onClearNew: () => void;
    onRemoveExisting: () => void;
    onUndoRemove: () => void;
}) {
    const inputRef = useRef<HTMLInputElement>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) onSelect(file);
        e.target.value = "";
    }

    const displayUrl = newPreview ?? (!removed ? existingUrl : null);

    if (displayUrl) {
        return (
            <div className="relative w-full aspect-video max-w-sm rounded-xl overflow-hidden border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={displayUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
                <button
                    type="button"
                    onClick={newPreview ? onClearNew : onRemoveExisting}
                    className="absolute top-2 right-2 size-7 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                    aria-label="Remove thumbnail"
                >
                    <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} className="text-white" />
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <input ref={inputRef} type="file" accept={ACCEPTED_IMAGE_TYPES} className="sr-only" onChange={handleChange} />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center justify-center w-full aspect-video max-w-sm rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/40 transition-colors gap-2 text-muted-foreground"
            >
                <HugeiconsIcon icon={ImageUploadIcon} size={28} strokeWidth={1.5} />
                <span className="text-sm font-medium">Click to upload thumbnail</span>
                <span className="text-xs">JPEG, PNG, WebP — max 5 MB</span>
            </button>
            {removed && (
                <button
                    type="button"
                    onClick={onUndoRemove}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                    <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={13} strokeWidth={2} />
                    Undo removal
                </button>
            )}
        </div>
    );
}

function GalleryAddTile({ onAdd }: { onAdd: (files: FileList) => void }) {
    const inputRef = useRef<HTMLInputElement>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files?.length) onAdd(e.target.files);
        e.target.value = "";
    }

    return (
        <>
            <input ref={inputRef} type="file" accept={ACCEPTED_IMAGE_TYPES} multiple className="sr-only" onChange={handleChange} />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex flex-col items-center justify-center gap-1 text-muted-foreground"
            >
                <HugeiconsIcon icon={Add01Icon} size={20} strokeWidth={1.75} />
                <span className="text-[11px]">Add</span>
            </button>
        </>
    );
}

function VideoSlot({
    existingUrl,
    removed,
    file,
    onSelect,
    onClearNew,
    onRemoveExisting,
    onUndoRemove,
}: {
    existingUrl: string | null;
    removed: boolean;
    file: File | null;
    onSelect: (file: File) => void;
    onClearNew: () => void;
    onRemoveExisting: () => void;
    onUndoRemove: () => void;
}) {
    const inputRef = useRef<HTMLInputElement>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const f = e.target.files?.[0];
        if (f) onSelect(f);
        e.target.value = "";
    }

    if (file) {
        const sizeMB = (file.size / 1024 / 1024).toFixed(1);
        return (
            <div className="flex items-center gap-3 rounded-xl border px-4 py-3">
                <div className="size-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <HugeiconsIcon icon={VideoIcon} size={18} strokeWidth={1.75} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{sizeMB} MB</p>
                </div>
                <button
                    type="button"
                    onClick={onClearNew}
                    className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Remove video"
                >
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
                </button>
            </div>
        );
    }

    if (existingUrl && !removed) {
        return (
            <div className="flex items-center gap-3 rounded-xl border px-4 py-3">
                <div className="size-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <HugeiconsIcon icon={VideoIcon} size={18} strokeWidth={1.75} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Current video tour</p>
                    <a href={existingUrl} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
                        Preview
                    </a>
                </div>
                <button
                    type="button"
                    onClick={onRemoveExisting}
                    className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Remove video"
                >
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <input ref={inputRef} type="file" accept={ACCEPTED_VIDEO_TYPES} className="sr-only" onChange={handleChange} />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex items-center gap-3 w-full rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/40 transition-colors px-4 py-4 text-muted-foreground"
            >
                <HugeiconsIcon icon={VideoIcon} size={20} strokeWidth={1.5} />
                <div className="text-left">
                    <p className="text-sm font-medium">Click to upload a video tour</p>
                    <p className="text-xs">MP4 or MOV — max 100 MB</p>
                </div>
            </button>
            {removed && (
                <button
                    type="button"
                    onClick={onUndoRemove}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                    <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={13} strokeWidth={2} />
                    Undo removal
                </button>
            )}
        </div>
    );
}
