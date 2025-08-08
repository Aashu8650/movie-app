"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Clock, Calendar, Users, Award } from "lucide-react";
import { Movie, SearchResult } from "@/types/movie";
import { OMDBService } from "@/lib/api";
import LoadingSpinner from "./LoadingSpinner";
import PlaceholderImage from "./PlaceholderImage";

interface MovieDetailsModalProps {
  movie: SearchResult | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieDetailsModal({
  movie,
  isOpen,
  onClose,
}: MovieDetailsModalProps) {
  const [movieDetails, setMovieDetails] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (isOpen && movie) {
      fetchMovieDetails();
    }
  }, [isOpen, movie]);

  const fetchMovieDetails = async () => {
    if (!movie) return;

    setLoading(true);
    setError(null);

    try {
      const details = await OMDBService.getMovieDetails(movie.imdbID);
      setMovieDetails(details);
    } catch (err) {
      setError("Failed to load movie details");
      console.error("Error fetching movie details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getImageSrc = () => {
    if (imageError || !movieDetails?.Poster || movieDetails.Poster === "N/A") {
      return "/placeholder-poster.jpg";
    }
    return movieDetails.Poster;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">{movie?.Title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-600 mb-4">{error}</p>
                <button onClick={fetchMovieDetails} className="btn-primary">
                  Try Again
                </button>
              </div>
            ) : movieDetails ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Poster */}
                <div className="lg:col-span-1">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={getImageSrc()}
                      alt={movieDetails.Title}
                      fill
                      className="object-cover"
                      onError={handleImageError}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized={imageError}
                    />
                    {/* Fallback for missing images */}
                    {imageError && (
                      <div className="absolute inset-0">
                        <PlaceholderImage
                          title="No Image Available"
                          size="lg"
                          className="h-full"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Title and Basic Info */}
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {movieDetails.Title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{movieDetails.Year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{movieDetails.Runtime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{movieDetails.imdbRating}/10</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{movieDetails.imdbVotes} votes</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {movieDetails.Rated}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {movieDetails.Type === "movie" ? "Movie" : "TV Series"}
                      </span>
                    </div>
                  </div>

                  {/* Plot */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Plot
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {movieDetails.Plot}
                    </p>
                  </div>

                  {/* Cast & Crew */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Cast
                      </h3>
                      <p className="text-gray-700">{movieDetails.Actors}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Director
                      </h3>
                      <p className="text-gray-700">{movieDetails.Director}</p>
                    </div>
                  </div>

                  {/* Genre & Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Genre
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {movieDetails.Genre.split(", ").map((genre, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Ratings */}
                  {movieDetails.Ratings && movieDetails.Ratings.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Ratings
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {movieDetails.Ratings.map((rating, index) => (
                          <div
                            key={index}
                            className="bg-gray-50 p-3 rounded-lg"
                          >
                            <div className="font-medium text-gray-900">
                              {rating.Source}
                            </div>
                            <div className="text-lg font-bold text-primary-600">
                              {rating.Value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Awards */}
                  {movieDetails.Awards && movieDetails.Awards !== "N/A" && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        Awards
                      </h3>
                      <p className="text-gray-700">{movieDetails.Awards}</p>
                    </div>
                  )}

                  {/* Additional Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Additional Information
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div>
                          <span className="font-medium">Language:</span>{" "}
                          {movieDetails.Language}
                        </div>
                        <div>
                          <span className="font-medium">Country:</span>{" "}
                          {movieDetails.Country}
                        </div>
                        {movieDetails.BoxOffice !== "N/A" && (
                          <div>
                            <span className="font-medium">Box Office:</span>{" "}
                            {movieDetails.BoxOffice}
                          </div>
                        )}
                        {movieDetails.Production !== "N/A" && (
                          <div>
                            <span className="font-medium">Production:</span>{" "}
                            {movieDetails.Production}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
