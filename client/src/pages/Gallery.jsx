import React, { useState, useEffect } from "react";
import axios from "axios";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);

  // Use the correct base URL for your backend
  const API_URL = 'http://localhost:5000/api/gallery';

  const fetchImages = async (cursor = null) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await axios.get(API_URL, {
        params: { next_cursor: cursor },
        responseType: 'json',
        headers: {
          'Accept': 'application/json'
        },
        withCredentials: true,
        timeout: 15000
      });
      
      const responseData = res.data;
      
      if (responseData && typeof responseData === 'object' && Array.isArray(responseData.images)) {
        // Set the images state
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
    <div className=" mt-24 font-primary p-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">
        Tujijenge Gallery
      </h1>

      {error && (
        <div className="p-4 mb-6 bg-red-100 border-l-4 border-red-500 text-red-700">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {isLoading && images.length === 0 && (
        <div className="flex justify-center py-12">
          <p className="text-lg">Loading gallery...</p>
        </div>
      )}

      {images.length > 0 && (
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className=" transition-shadow duration-300"
            >
              <div className="relative pb-[66%]">
                <img
                  src={img.url}
                  alt={img.title || "Gallery image"}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && isLoading && (
        <div className="flex justify-center py-4">
          <p>Loading more images...</p>
        </div>
      )}

      {nextCursor && !isLoading && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => fetchImages(nextCursor)}
            className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition"
          >
            Load More
          </button>
        </div>
      )}

      {!isLoading && images.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-xl text-gray-500 mb-4">No images found</p>
          <button 
            onClick={() => fetchImages()} 
            className="px-6 py-2 bg-blue-900 hover:bg-blue-900 text-white font-semibold rounded-lg"
          >
            Refresh Gallery
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;