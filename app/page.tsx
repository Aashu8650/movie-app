"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchResult, SearchFilters } from "@/types/movie";
import { OMDBService } from "@/lib/api";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import MovieDetailsModal from "@/components/MovieDetailsModal";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import SkeletonLoader from "@/components/SkeletonLoader";

export default function Home() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState<SearchResult | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastSearch, setLastSearch] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSearch = useCallback(
    async (query: string, filters: SearchFilters) => {
      if (!query.trim()) {
        setSearchResults([]);
        setTotalResults(0);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setLastSearch(query);

      try {
        console.log("Searching for:", query, "with filters:", filters);
        const response = await OMDBService.searchMovies(
          query,
          currentPage,
          filters
        );
        console.log("API Response:", response);
        setSearchResults(response.Search || []);
        setTotalResults(parseInt(response.totalResults) || 0);
        console.log("Set search results:", response.Search?.length || 0);
      } catch (err) {
        setError("Failed to search movies. Please try again.");
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    },
    [currentPage]
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (lastSearch) {
      handleSearch(lastSearch, {});
    }
  };

  const handleMovieClick = (movie: SearchResult) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const totalPages = Math.ceil(totalResults / 10);

  // Debug logging
  console.log("Current state:", {
    loading,
    error,
    searchResultsLength: searchResults.length,
    totalResults,
    lastSearch,
    isTyping,
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Movie Explorer
            </h1>
            <p className="text-gray-600 text-lg">
              Search and discover your favorite movies and TV series
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <SearchBar
            onSearch={handleSearch}
            isLoading={loading}
            onTyping={setIsTyping}
          />
        </motion.div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Loading State */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="text-center py-8">
                <LoadingSpinner size="lg" className="mb-4" />
                <p className="text-gray-600 text-lg font-medium">
                  Searching for movies...
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Please wait while we fetch the latest results
                </p>
              </div>
              <SkeletonLoader count={10} />
            </motion.div>
          )}

          {/* Typing Indicator */}
          {isTyping && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <div
                  className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
              <p className="text-gray-500 text-sm mt-2">Type to search...</p>
            </motion.div>
          )}

          {/* Debug Test Button */}
          <div className="text-center py-4">
            <button
              onClick={() => handleSearch("guardians", {})}
              className="btn-primary"
            >
              Test Search "guardians"
            </button>

            {/* Debug Info */}
            <div className="mt-4 p-4 bg-gray-100 rounded-lg text-left text-sm">
              <h4 className="font-bold mb-2">Debug Info:</h4>
              <p>Loading: {loading.toString()}</p>
              <p>Error: {error || "none"}</p>
              <p>Search Results: {searchResults.length}</p>
              <p>Total Results: {totalResults}</p>
              <p>Last Search: {lastSearch || "none"}</p>
              <p>Is Typing: {isTyping.toString()}</p>
            </div>
          </div>

          {/* Error State */}
          {error && !loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 rounded-lg p-6 text-center"
            >
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={() => handleSearch(lastSearch, {})}
                className="btn-primary"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Empty State */}
          {!loading && !error && searchResults.length === 0 && lastSearch && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center"
            >
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No movies found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or filters to find what you're
                looking for.
              </p>
            </motion.div>
          )}

          {/* Results Grid */}
          {searchResults.length > 0 && (
            <>
              {/* Results Count */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-600"
              >
                Found {totalResults} result{totalResults !== 1 ? "s" : ""}
              </motion.div>

              {/* Movie Grid */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
              >
                <AnimatePresence>
                  {searchResults.map((movie, index) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onClick={handleMovieClick}
                      index={index}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-8"
                >
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </motion.div>
              )}
            </>
          )}

          {/* Initial State */}
          {!loading && !error && searchResults.length === 0 && !lastSearch && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-gray-200 rounded-lg p-12 text-center"
            >
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Start exploring movies
              </h3>
              <p className="text-gray-600">
                Use the search bar above to find your favorite movies and TV
                series.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      {/* Movie Details Modal */}
      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}
