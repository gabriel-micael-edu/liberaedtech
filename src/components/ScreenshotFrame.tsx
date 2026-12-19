import { useEffect, useState } from 'react';
import { Expand, Image as ImageIcon } from 'lucide-react';

interface ScreenshotFrameProps {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly priority?: boolean;
  readonly onOpenLightbox?: () => void;
  readonly fallbackTitle?: string;
}

export function ScreenshotFrame({
  src,
  alt,
  caption,
  priority = false,
  onOpenLightbox,
  fallbackTitle,
}: ScreenshotFrameProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const frameContent = hasError ? (
    <div
      className="surface-soft flex aspect-video w-full flex-col items-center justify-center gap-3 p-6 text-center"
      role="img"
      aria-label={alt}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}
      >
        <ImageIcon size={24} aria-hidden="true" />
      </div>
      <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
        {fallbackTitle ?? 'Prévia do Escape Room (Oficial) 3.0'}
      </p>
      <p className="text-small text-muted max-w-md">{alt}</p>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      width={1280}
      height={720}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className="block aspect-video w-full object-cover object-top"
    />
  );

  return (
    <figure className="m-0 flex flex-col gap-2.5">
      <div className="surface-card relative overflow-hidden">
        {onOpenLightbox && !hasError ? (
          <button
            type="button"
            onClick={onOpenLightbox}
            className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            aria-label={`Ampliar captura: ${alt}`}
          >
            {frameContent}
            <span
              className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{
                backgroundColor: 'var(--card)',
                color: 'var(--text-primary)',
                border: 'var(--border-width) solid var(--border)',
              }}
            >
              <Expand size={14} aria-hidden="true" />
              Ampliar
            </span>
          </button>
        ) : (
          frameContent
        )}
      </div>
      {caption ? (
        <figcaption className="text-caption text-muted text-center">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
