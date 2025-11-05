import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import VideoGenerator from './components/VideoGenerator';
import CreditModal from './components/CreditModal';
import type { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'info' | 'warning' | 'error' } | null>(null);

  const showNotification = useCallback((message: string, type: 'info' | 'warning' | 'error' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  }, []);

  const handleLogin = useCallback(() => {
    // This is a simulated login. In a real app, this would involve an OAuth flow.
    const mockUser: User = {
      name: 'Alex Doe',
      email: 'alex.doe@example.com',
      avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`,
      credits: 30,
    };
    setUser(mockUser);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);
  
  const handleCreditsDeducted = useCallback((amount: number) => {
    setUser(currentUser => {
      if (!currentUser) return null;
      const newCredits = currentUser.credits - amount;
      if (newCredits <= 20 && newCredits > 0) {
        showNotification('Warning: You have 20 or fewer credits remaining.', 'warning');
      }
      return { ...currentUser, credits: newCredits };
    });
  }, [showNotification]);

  const handleAddCredits = useCallback((amount: number) => {
    setUser(currentUser => {
      if (!currentUser) return null;
      return { ...currentUser, credits: currentUser.credits + amount };
    });
    setIsModalOpen(false);
    showNotification(`Successfully added ${amount} credits!`, 'info');
  }, [showNotification]);

  const notificationStyles = {
    info: 'bg-blue-500',
    warning: 'bg-yellow-500 text-gray-800',
    error: 'bg-red-500',
  };

  return (
    <div className="min-h-screen text-white font-sans bg-gray-900 bg-gradient-to-br from-[#1E1B4B] to-[#121212]">
       {notification && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-lg shadow-lg ${notificationStyles[notification.type]}`}>
          {notification.message}
        </div>
      )}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header user={user} onLogin={handleLogin} onLogout={handleLogout} onOpenModal={() => setIsModalOpen(true)} />
        <main className="flex-grow flex justify-center pt-28">
          <VideoGenerator 
            user={user} 
            onCreditsDeducted={handleCreditsDeducted} 
            onLogin={handleLogin}
            onOpenModal={() => setIsModalOpen(true)}
            showNotification={showNotification}
          />
        </main>
        <CreditModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onConfirm={handleAddCredits}
        />
      </div>
    </div>
  );
};

export default App;