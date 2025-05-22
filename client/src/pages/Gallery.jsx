import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const API_URL = "https://authentication-0wl9.onrender.com/api/gallery";

  // Enhancement #3: Dynamic Image Sizing
  const getImageUrl = (img, width = 800) => {
    if (!img.url) return "https://via.placeholder.com/400x300?text=Image+Not+Found";
    return img.url.replace(
      '/upload/', 
      `/upload/w_${width},q_auto,f_auto/`
    );
  };

  const fetchImages = async (cursor = null) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await axios.get(API_URL, {
        params: { next_cursor: cursor },
      });
      
      const responseData = res.data;
      
      if (responseData && Array.isArray(responseData.images)) {
        setImages(prev => cursor ? [...prev, ...responseData.images] : responseData.images);
        setNextCursor(responseData.nextCursor);
        
        if (responseData.images.length === 0 && !cursor) {
          setError("No images found in gallery.");
        }
      } else {
        setError("Received invalid data format from server.");
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Failed to load images");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div className="mt-24 font-primary p-4">
      {/* Enhancement #1: Smooth Lightbox Transitions */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              className="relative max-w-4xl w-full max-h-[90vh]"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <button 
                className="absolute -top-10 right-0 text-white text-3xl hover:text-gray-300 z-50"
                onClick={() => setSelectedImage(null)}
              >
                &times;
              </button>
              <div className="flex justify-center items-center h-full">
                <img
                  src={getImageUrl(selectedImage, 1200)}
                  alt={selectedImage.title || "Full view"}
                  className="max-w-full max-h-[80vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">
        Tujijenge Gallery
      </h1>

      {error && (
        <div className="p-4 mb-6 bg-red-100 border-l-4 border-red-500 text-red-700">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Enhancement #6: Advanced Loading States */}
      {isLoading && images.length === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="relative pb-[66%] bg-gray-200 animate-pulse rounded-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
          {images.map((img) => (
            <div
              key={img.id}
              className="transition-shadow duration-300 hover:shadow-lg cursor-pointer overflow-hidden"
              onClick={() => setSelectedImage(img)}
            >
              {/* Enhancement #6: Smooth image loading */}
              <div className="relative pb-[66%] bg-gray-100">
                <img
                  src={getImageUrl(img, 400)}
                  alt={img.title || "Gallery image"}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 opacity-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onLoad={(e) => e.target.classList.remove('opacity-0')}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                    e.target.classList.remove('opacity-0');
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && isLoading && (
        <div className="flex justify-center py-8">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {nextCursor && !isLoading && (
        <div className="flex justify-center mt-10 mb-10">
          <button
            onClick={() => fetchImages(nextCursor)}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold  transition flex items-center"
          >
            Load More
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      )}

      {!isLoading && images.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center py-16">
          <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-xl text-gray-500 mb-4">No images found</p>
          <button 
            onClick={() => fetchImages()} 
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            Refresh Gallery
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;