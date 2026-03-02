import { Skeleton } from "@/components/ui/Skeleton";

export default function ProfileLoading() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Profile header skeleton */}
        <div className="flex items-center gap-5 bg-gray-900 rounded-xl p-5 border border-gray-800">
          <Skeleton className="w-20 h-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>

        {/* Ranked skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>

        {/* Match history skeletons */}
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      </div>
    </main>
  );
}
