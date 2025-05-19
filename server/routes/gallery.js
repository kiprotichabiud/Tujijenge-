import express from 'express';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const router = express.Router();

// Add a health check endpoint to verify the route is working
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Gallery API is running' });
});

router.get('/', async (req, res) => {
  const { next_cursor } = req.query;
  
  console.log('Gallery API request received with next_cursor:', next_cursor);
  
  try {
    // Check if required environment variables are set
    if (!process.env.CLOUD_NAME || !process.env.API_KEY || !process.env.API_SECRET) {
      console.error('Missing Cloudinary credentials');
      return res.status(500).json({
        error: 'Server configuration error - Cloudinary credentials not set'
      });
    }
    
    // Construct request data
    const requestData = {
      expression: 'folder:tujijenge_gallery',
      max_results: 12
    };
    
    // Only add next_cursor if it exists and is not "null"
    if (next_cursor && next_cursor !== "null") {
      requestData.next_cursor = next_cursor;
    }
    
    console.log('Making request to Cloudinary with:', {
      url: `https://api.cloudinary.com/v1_1/${process.env.CLOUD_NAME}/resources/search`,
      requestData: requestData,
      auth: {
        username: `${process.env.API_KEY.substring(0, 3)}...`, // Log only first 3 chars for security
        password: '***' // Don't log the secret
      }
    });
    
    const result = await axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.CLOUD_NAME}/resources/search`,
      requestData,
      {
        auth: {
          username: process.env.API_KEY,
          password: process.env.API_SECRET,
        },
        timeout: 10000 // 10 seconds timeout
      }
    );
    
    // Check if we have valid resources
    if (!result.data || !Array.isArray(result.data.resources)) {
      console.error('Invalid response from Cloudinary:', result.data);
      return res.status(500).json({ error: 'Invalid response from image service' });
    }
    
    // Format response
    const responseData = {
      images: result.data.resources.map(img => ({
        id: img.asset_id || String(Math.random()),
        url: img.secure_url || '',
        title: img.public_id || '',
      })),
      nextCursor: result.data.next_cursor || null,
      total: result.data.total_count || 0
    };
    
    // Set response headers explicitly
    res.setHeader('Content-Type', 'application/json');
    
    // Log what we're sending
    console.log('Sending gallery data:', {
      imagesCount: responseData.images.length,
      hasNextCursor: Boolean(responseData.nextCursor)
    });
    
    // Return the JSON data
    return res.status(200).json(responseData);
    
  } catch (err) {
    console.error('Cloudinary fetch error:', err);
    
    // Set content type explicitly for error responses too
    res.setHeader('Content-Type', 'application/json');
    
    if (err.response) {
      // Log more details about the error
      console.error('Error response status:', err.response.status);
      console.error('Error response headers:', err.response.headers);
      console.error('Error response data:', err.response.data);
      
      // Server responded with error
      return res.status(err.response.status || 500).json({
        error: 'Failed to fetch images',
        details: err.message
      });
    } else if (err.request) {
      // No response received
      return res.status(503).json({
        error: 'No response from image service',
        details: 'Request timed out'
      });
    } else {
      // Request setup error
      return res.status(500).json({
        error: 'Failed to fetch images',
        details: err.message
      });
    }
  }
});

export default router;