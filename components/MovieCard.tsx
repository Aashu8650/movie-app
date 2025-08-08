"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SearchResult } from "@/types/movie";
import { useState } from "react";
import PlaceholderImage from "./PlaceholderImage";

interface MovieCardProps {
  movie: SearchResult;
  onClick: (movie: SearchResult) => void;
  index: number;
}

export default function MovieCard({ movie, onClick, index }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const getImageSrc = () => {
    if (imageError || movie.Poster === "N/A" || !movie.Poster) {
      return "/placeholder-poster.jpg";
    }
    return movie.Poster;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="card cursor-pointer group"
      onClick={() => onClick(movie)}
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        <Image
          src={getImageSrc()}
          alt={movie.Title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          unoptimized={imageError} // Skip optimization for fallback images
        />

        {/* Type Badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${
              movie.Type === "movie"
                ? "bg-blue-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {movie.Type === "movie" ? "Movie" : "Series"}
          </span>
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium">
              View Details
            </div>
          </div>
        </div>

        {/* Fallback for missing images */}
        {imageError && (
          <div className="absolute inset-0">
            <PlaceholderImage title="No Image" size="md" className="h-full" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-primary-600 transition-colors">
          {movie.Title}
        </h3>
        <p className="text-gray-600 text-sm">{movie.Year}</p>
      </div>
    </motion.div>
  );
}
