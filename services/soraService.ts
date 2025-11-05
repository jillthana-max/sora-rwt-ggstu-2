export interface VideoGenerationResult {
  videoUrl: string;
  creditCost: number;
}

// NOTE: This is a mock API call.
export const generateVideo = async (sourceUrl: string): Promise<VideoGenerationResult> => {
  console.log(`Requesting new video from source: ${sourceUrl}`);

  // Simulate network delay and processing time (e.g., 3-5 seconds)
  const delay = Math.random() * 2000 + 3000;
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate a 5% chance of failure
      if (Math.random() < 0.05) {
        reject(new Error("Failed to process the video. Please try again."));
      } else {
        // In a real application, this URL would come from the API response.
        // Using a different royalty-free video for demonstration.
        resolve({
          videoUrl: 'https://videos.pexels.com/video-files/856943/856943-hd_1280_720_25fps.mp4',
          creditCost: 10,
        });
      }
    }, delay);
  });
};