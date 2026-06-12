function SkeletonTile({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-[22px] border border-white/[0.07] bg-surface-2 ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <div className="relative z-10 flex min-h-dvh">
      <div className="hidden w-[70px] flex-shrink-0 border-r border-white/[0.07] bg-surface-1 md:block lg:w-[236px]" />
      <main className="flex-1 px-5 pb-24 pt-6 md:px-[30px]">
        <div className="mb-[22px] h-4 w-56 animate-pulse rounded bg-surface-2" />
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
          <SkeletonTile className="col-span-full h-[196px]" />
          <SkeletonTile className="h-[188px]" />
          <SkeletonTile className="h-[188px]" />
          <SkeletonTile className="h-[188px]" />
          <SkeletonTile className="h-[188px]" />
          <SkeletonTile className="col-span-full h-[180px] md:col-span-2" />
        </div>
      </main>
    </div>
  );
}
