import { motion } from "framer-motion";

interface SkeletonLoaderProps {
  count?: number;
  className?: string;
}

export default function SkeletonLoader({
  count = 6,
  className = "",
}: SkeletonLoaderProps) {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          {/* Poster skeleton */}
          <div className="relative aspect-[2/3] bg-gray-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
          </div>

          {/* Content skeleton */}
          <div className="p-4 space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse" />
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
