interface SectionSkeletonProps {
  readonly label?: string;
}

export function SectionSkeleton({ label = 'Carregando seção...' }: SectionSkeletonProps) {
  return (
    <section
      className="site-container section-spacing"
      aria-busy="true"
      aria-label={label}
    >
      <div className="flex flex-col gap-6">
        <div className="skeleton-block h-8 w-64 max-w-full" />
        <div className="skeleton-block h-5 w-96 max-w-full" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="skeleton-block aspect-video w-full" />
          <div className="flex flex-col gap-4">
            <div className="skeleton-block h-6 w-3/4" />
            <div className="skeleton-block h-4 w-full" />
            <div className="skeleton-block h-4 w-5/6" />
            <div className="skeleton-block h-20 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
