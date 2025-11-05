import React, { useState } from 'react';
import { generateVideo } from '../services/soraService';
import type { User } from '../types';
import GoogleIcon from './icons/GoogleIcon';

interface VideoGeneratorProps {
  user: User | null;
  onCreditsDeducted: (amount: number) => void;
  onLogin: () => void;
  onOpenModal: () => void;
  showNotification: (message: string, type?: 'info' | 'warning' | 'error') => void;
}

const loadingMessages = [
  "Analyzing video frames...",
  "Applying generative model...",
  "Rendering new video sequence...",
  "Finalizing high-resolution output...",
  "Almost there..."
];

const VideoGenerator: React.FC<VideoGeneratorProps> = ({ user, onCreditsDeducted, onLogin, onOpenModal, showNotification }) => {
  const [sourceUrl, setSourceUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setGeneratedVideoUrl(null);

    if (!user) {
      setError("Please log in to generate a video.");
      return;
    }

    if (!sourceUrl) {
      setError("Please enter a video URL.");
      return;
    }
    
    if (!sourceUrl.startsWith('https://sora.chatgpt.com/p/')) {
      setError("ลิงค์ไม่ถูกต้อง");
      return;
    }

    if (user.credits < 10) {
      showNotification("Your credits are insufficient. Please top up.", 'error');
      onOpenModal();
      return;
    }

    showNotification('Sending video request...', 'info');
    setIsLoading(true);

    try {
      const result = await generateVideo(sourceUrl);
      setGeneratedVideoUrl(result.videoUrl);
      onCreditsDeducted(result.creditCost);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);

  React.useEffect(() => {
    if (isLoading) {
      let i = 0;
      const interval = setInterval(() => {
        i = (i + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[i]);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col items-center gap-6 text-center w-full max-w-3xl mx-auto px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
        Create Incredible Videos
      </h1>
      <p className="text-lg text-gray-300 max-w-xl">
        Enter a source video URL to transform it with our cutting-edge AI. Unleash your creativity and bring your ideas to life in seconds.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://sora.chatgpt.com/p/..."
            className="flex-grow bg-gray-800/50 border-2 border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center shrink-0">
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="http://www.w3.org/2000/svg">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate'
            )}
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-3">Cost: 10 credits per generation.</p>
      </form>
      
      {isLoading && (
        <div className="mt-6 text-center text-indigo-300">
          <p>{loadingMessage}</p>
        </div>
      )}

      {error && (
        <div className="mt-4 text-center p-3 rounded-lg bg-red-900 bg-opacity-30 flex flex-col items-center gap-4 w-full max-w-2xl">
          <p className="text-red-400">{error}</p>
          {!user && (
             <button 
                onClick={onLogin} 
                className="bg-white text-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                <GoogleIcon />
                Login with Google
              </button>
          )}
        </div>
      )}

      {generatedVideoUrl && !isLoading && (
        <div className="w-full max-w-2xl mt-8 pt-8 flex flex-col items-center text-center border-t-2 border-gray-800">
          <h3 className="text-3xl font-semibold mb-4 text-center">Your Generated Video is Ready!</h3>
          <div className="h-[50vh] aspect-[9/16] rounded-lg overflow-hidden border-2 border-indigo-500 shadow-lg bg-black">
             <video key={generatedVideoUrl} controls muted loop className="w-full h-full object-contain">
                <source src={generatedVideoUrl} type="video/mp4" />
                Your browser does not support the video tag.
             </video>
          </div>
          <div className="flex gap-4 mt-4 w-full max-w-[320px]">
             <a
              href={generatedVideoUrl}
              download="generated-video.mp4"
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              Download
            </a>
            <button onClick={() => setGeneratedVideoUrl(null)} className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
              Clear Result
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoGenerator;