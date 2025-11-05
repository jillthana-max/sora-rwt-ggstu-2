import React from 'react';
import type { User } from '../types';
import GoogleIcon from './icons/GoogleIcon';
import CloudIcon from './icons/CloudIcon';

interface HeaderProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  onOpenModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout, onOpenModal }) => {

  return (
    <>
      <header className="bg-transparent p-4 absolute top-0 w-full z-40">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <CloudIcon className="w-12 h-auto" />
            <h1 className="text-2xl font-bold text-indigo-300">
              Sora2 Video Generator
            </h1>
          </div>
          <nav>
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-800 bg-opacity-70 px-3 py-1.5 rounded-full text-sm">
                  <span className="text-yellow-400">⚡</span>
                  <span>{user.credits} Credits</span>
                </div>
                <button 
                  onClick={onOpenModal}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1.5 px-4 rounded-full text-sm transition-colors">
                  Top Up
                </button>
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full border-2 border-indigo-500" />
                <button onClick={onLogout} className="text-gray-300 hover:text-white transition-colors font-semibold">
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={onLogin} 
                className="bg-white text-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                <GoogleIcon />
                Login with Google
              </button>
            )}
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;