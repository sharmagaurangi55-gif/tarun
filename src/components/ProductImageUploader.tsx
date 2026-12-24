import React, { useRef, useState } from 'react';
import { Upload, X, Link2, Loader2, Image as ImageIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { Product } from '../types';

export type ImageSlotKey = keyof Product['images'];

interface SlotMeta {
  key: ImageSlotKey;
  label: string;
  hint: string;
  required?: boolean;
}

export const IMAGE_SLOTS: SlotMeta[] = [
  { key: 'front', label: 'Front View', hint: 'Main cover photo', required: true },
  { key: 'side', label: 'Side View', hint: 'Side profile & clasp' },
  { key: 'closeup', label: 'Close-Up Detail', hint: 'Texture & gold sheen' },
  { key: 'model', label: 'On Model', hint: 'Scale & styling shot' },
  { key: 'lifestyle', label: 'Lifestyle', hint: 'Editorial / outfit look' },
  { key: 'packaging', label: 'Packaging', hint: 'Gift box & pouch' },
];

const ACCEPTED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function isAllowedPreviewUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/api/uploads/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface ProductImageUploaderProps {
  images: Product['images'];
  onChange: (next: Product['images']) => void;
  authToken: string;
  onSessionExpired: () => void;
}

export const ProductImageUploader: React.FC<ProductImageUploaderProps> = ({
  images,
  onChange,
  authToken,
  onSessionExpired,
}) => {
  const fileInputRefs = useRef<Partial<Record<ImageSlotKey, HTMLInputElement | null>>>({});
  const [uploadingSlot, setUploadingSlot] = useState<ImageSlotKey | null>(null);
  const [slotErrors, setSlotErrors] = useState<Partial<Record<ImageSlotKey, string>>>({});
  const [urlInputSlot, setUrlInputSlot] = useState<ImageSlotKey | null>(null);
  const [urlDraft, setUrlDraft] = useState('');

  const setSlotValue = (key: ImageSlotKey, url: string | undefined) => {
    const next: Product['images'] = { ...images };
    if (key === 'front') {
      next.front = url || '';
    } else if (url) {
      next[key] = url;
    } else {
      delete next[key];
    }
    onChange(next);
  };

  const clearSlotError = (key: ImageSlotKey) => {
    setSlotErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleFileSelected = async (key: ImageSlotKey, file: File | null) => {
    if (!file) return;
    clearSlotError(key);

    if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
      setSlotErrors((prev) => ({
        ...prev,
        [key]: 'Use PNG, JPG, or WebP only.',
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSlotErrors((prev) => ({
        ...prev,
        [key]: 'Max file size is 5 MB.',
      }));
      return;
    }

    setUploadingSlot(key);
    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': file.type,
          Authorization: `Bearer ${authToken}`,
        },
        body: file,
      });

      if (response.status === 401) {
        onSessionExpired();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setSlotErrors((prev) => ({
          ...prev,
          [key]: data.error || 'Upload failed. Try again.',
        }));
        return;
      }

      setSlotValue(key, data.url);
    } catch {
      setSlotErrors((prev) => ({
        ...prev,
        [key]: 'Network error while uploading.',
      }));
    } finally {
      setUploadingSlot(null);
      const input = fileInputRefs.current[key];
      if (input) input.value = '';
    }
  };

  const handleApplyUrl = (key: ImageSlotKey) => {
    clearSlotError(key);
    const trimmed = urlDraft.trim();
    if (!isAllowedPreviewUrl(trimmed)) {
      setSlotErrors((prev) => ({
        ...prev,
        [key]: 'Enter a valid http(s) image URL.',
      }));
      return;
    }
    setSlotValue(key, trimmed);
    setUrlInputSlot(null);
    setUrlDraft('');
  };

  const filledCount = IMAGE_SLOTS.filter((slot) => Boolean(images[slot.key])).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-[#53101B] uppercase tracking-wider">
            Separate Product Images ({filledCount}/{IMAGE_SLOTS.length} uploaded)
          </p>
          <p className="text-[10px] text-[#8C6D62]">
            Upload each angle independently (PNG, JPG, WebP • max 5 MB each) or paste an image link.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {IMAGE_SLOTS.map((slot) => {
          const currentUrl = images[slot.key] || '';
          const isUploading = uploadingSlot === slot.key;
          const error = slotErrors[slot.key];
          const showUrlInput = urlInputSlot === slot.key;

          return (
            <div
              key={slot.key}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0] || null;
                void handleFileSelected(slot.key, file);
              }}
              className={`rounded-2xl border p-2.5 bg-white transition flex flex-col gap-2 ${
                error
                  ? 'border-red-300 bg-red-50/30'
                  : currentUrl
                  ? 'border-[#C59B27]/60'
                  : 'border-[#EDE4DA]'
              }`}
            >
              {/* Slot Label */}
              <div className="flex items-start justify-between gap-1">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#2D1A1E] truncate">
                    {slot.label}
                    {slot.required && <span className="text-[#7E192B] ml-0.5">*</span>}
                  </p>
                  <p className="text-[9px] text-[#8C6D62] truncate">{slot.hint}</p>
                </div>
                {currentUrl && (
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                )}
              </div>

              {/* Hidden file input */}
              <input
                ref={(el) => {
                  fileInputRefs.current[slot.key] = el;
                }}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  void handleFileSelected(slot.key, file);
                }}
              />

              {/* Preview / Upload Area */}
              {currentUrl ? (
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F5EFEB] border border-[#EFE7DE] group">
                  <img
                    src={currentUrl}
                    alt={slot.label}
                    className="w-full h-full object-cover"
                  />
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white">
                      <Loader2 size={20} className="animate-spin" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setSlotValue(slot.key, undefined)}
                    className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/95 text-[#7E192B] hover:bg-red-50 shadow-xs cursor-pointer transition"
                    title={`Remove ${slot.label}`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRefs.current[slot.key]?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-[#DFD2C4] hover:border-[#7E192B] bg-[#FAF7F2] hover:bg-[#FAF1E4]/60 transition flex flex-col items-center justify-center gap-1.5 p-2 text-center cursor-pointer disabled:opacity-60"
                >
                  {isUploading ? (
                    <>
                      <Loader2 size={20} className="text-[#7E192B] animate-spin" />
                      <span className="text-[10px] font-semibold text-[#7E192B]">Uploading...</span>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 rounded-full bg-white border border-[#EDE4DA] flex items-center justify-center text-[#7E192B]">
                        <Upload size={14} />
                      </div>
                      <span className="text-[10px] font-semibold text-[#53101B]">
                        Upload Image
                      </span>
                      <span className="text-[9px] text-[#8C6D62]">Click or drop file</span>
                    </>
                  )}
                </button>
              )}

              {/* Actions Row */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRefs.current[slot.key]?.click()}
                  className="flex-1 px-2 py-1 rounded-lg bg-[#FAF6F0] hover:bg-[#F1E7DC] border border-[#EDE4DA] text-[10px] font-semibold text-[#53101B] flex items-center justify-center gap-1 cursor-pointer transition disabled:opacity-60"
                >
                  <ImageIcon size={11} />
                  <span>{currentUrl ? 'Replace' : 'Choose'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (showUrlInput) {
                      setUrlInputSlot(null);
                      setUrlDraft('');
                    } else {
                      setUrlInputSlot(slot.key);
                      setUrlDraft(currentUrl.startsWith('http') ? currentUrl : '');
                      clearSlotError(slot.key);
                    }
                  }}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition ${
                    showUrlInput
                      ? 'bg-[#6B1724] text-white border-[#6B1724]'
                      : 'bg-white text-[#8C6D62] hover:text-[#53101B] border-[#EDE4DA]'
                  }`}
                  title="Paste image URL"
                >
                  <Link2 size={11} />
                </button>
              </div>

              {/* Optional URL input */}
              {showUrlInput && (
                <div className="flex gap-1">
                  <input
                    type="url"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 min-w-0 px-2 py-1 text-[10px] border border-[#EDE4DA] rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-[#7E192B]"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyUrl(slot.key)}
                    className="px-2 py-1 bg-[#6B1724] text-white rounded-lg text-[10px] font-bold cursor-pointer"
                  >
                    Set
                  </button>
                </div>
              )}

              {/* Slot Error */}
              {error && (
                <p className="text-[9px] text-red-700 flex items-center gap-1 font-medium">
                  <AlertCircle size={10} className="shrink-0" />
                  <span>{error}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
