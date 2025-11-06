import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import VideoGenerator from './components/VideoGenerator';
import CreditModal from './components/CreditModal';
import type { User } from './types';
import { auth, googleProvider } from './firebase';
// FIX: Import Firebase v8 compat User type. The modular imports that were causing errors have been removed.
import firebase from 'firebase/compat/app';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'info' | 'warning' | 'error' } | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    // FIX: Use the v8 compat onAuthStateChanged method.
    const unsubscribe = auth.onAuthStateChanged((firebaseUser: firebase.User | null) => {
      if (firebaseUser) {
        // NOTE: In the next step, we will fetch/create this user's data from Firestore.
        // For now, we'll create a user object with mock credits.
        const appUser: User = {
          name: firebaseUser.displayName || 'Anonymous User',
          email: firebaseUser.email || '',
          avatarUrl: firebaseUser.photoURL || `https://i.pravatar.cc/150?u=${firebaseUser.uid}`,
          credits: 30, // Mock credits for now
        };
        setUser(appUser);
      } else {
        setUser(null);
      }
      setIsLoadingAuth(false);
    });

    return () => unsubscribe(); // Cleanup subscription on unmount
  }, []);

  const showNotification = useCallback((message: string, type: 'info' | 'warning' | 'error' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  }, []);

  const handleLogin = useCallback(async () => {
    try {
      // FIX: Use the v8 compat signInWithPopup method.
      await auth.signInWithPopup(googleProvider);
      // onAuthStateChanged will handle setting the user state.
    } catch (error) {
      console.error("Authentication error:", error);
      showNotification('Login failed. Please try again.', 'error');
    }
  }, [showNotification]);

  const handleLogout = useCallback(async () => {
    try {
      // FIX: Use the v8 compat signOut method.
      await auth.signOut();
      // onAuthStateChanged will set user to null.
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, []);
  
  const handleCreditsDeducted = useCallback((amount: number) => {
    // This logic will be updated to use Firestore in the next task.
    setUser(currentUser => {
      if (!currentUser) return null;
      const newCredits = currentUser.credits - amount;
      if (newCredits <= 20 && newCredits > 0) {
        showNotification('Warning: You have 20 or fewer credits remaining.', 'warning');
      }
      const updatedUser = { ...currentUser, credits: newCredits };
      return updatedUser;
    });
  }, [showNotification]);

  const handleAddCredits = useCallback((amount: number) => {
    // This logic will be updated to use Firestore in the next task.
    setUser(currentUser => {
      if (!currentUser) return null;
      const updatedUser = { ...currentUser, credits: currentUser.credits + amount };
      return updatedUser;
    });
    setIsModalOpen(false);
    showNotification(`Successfully added ${amount} credits!`, 'info');
  }, [showNotification]);

  const notificationStyles = {
    info: 'bg-blue-500',
    warning: 'bg-yellow-500 text-gray-800',
    error: 'bg-red-500',
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">
        Loading...
      </div>
    );
  }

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