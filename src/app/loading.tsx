export default function Loading() {
  return (
    <div
      className="min-h-screen bg-ivory px-5 py-12 sm:px-8"
      aria-busy="true"
      aria-label="Loading portfolio content"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex items-center justify-between border-b border-rule pb-5">
          <div className="h-8 w-40 animate-pulse bg-linen" />
          <div className="hidden gap-6 sm:flex">
            <div className="h-4 w-16 animate-pulse bg-linen" />
            <div className="h-4 w-16 animate-pulse bg-linen" />
            <div className="h-4 w-16 animate-pulse bg-linen" />
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="h-6 w-52 animate-pulse bg-linen" />
            <div className="h-14 w-full animate-pulse bg-linen" />
            <div className="h-14 w-4/5 animate-pulse bg-linen" />
            <div className="h-24 w-full animate-pulse bg-linen" />
          </div>
          <div className="h-96 animate-pulse border border-rule bg-paper lg:col-span-5" />
        </div>
      </div>
    </div>
  );
}
