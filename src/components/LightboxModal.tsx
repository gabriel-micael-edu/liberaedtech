import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  readonly isOpen: boolean;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly onClose: () => void;
}

export default function LightboxModal({
  isOpen,
  src,
  alt,
  caption,
  onClose,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      aria-labelledby="lightbox-caption"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {isOpen ? (
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p id="lightbox-caption" className="text-small m-0 font-semibold">
              {caption}
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="btn-icon-chip shrink-0"
              aria-label="Fechar visualização ampliada"
            >
              <X size={18} aria-hidden="true" />
              <span className="hidden sm:inline">Fechar</span>
            </button>
          </div>
          <div className="overflow-hidden rounded-xl" style={{ border: 'var(--border-width) solid var(--border)' }}>
            <img
              src={src}
              alt={alt}
              width={1280}
              height={720}
              decoding="async"
              className="block max-h-[78vh] w-full object-contain"
              style={{ backgroundColor: 'var(--bg)' }}
            />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
