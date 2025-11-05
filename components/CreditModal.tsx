
import React, { useState } from 'react';

interface CreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
}

const creditOptions = [
  { credits: 50, price: 5 },
  { credits: 120, price: 10, bestValue: true },
  { credits: 300, price: 20 },
];

const CreditModal: React.FC<CreditModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [selectedCredits, setSelectedCredits] = useState<number>(creditOptions[1].credits);

  if (!isOpen) {
    return null;
  }

  const handleConfirm = () => {
    onConfirm(selectedCredits);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 transition-opacity" onClick={onClose}>
      <div className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 w-full max-w-md p-8 m-4 text-white relative transform transition-all" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-3xl font-bold mb-2 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
          Top Up Credits
        </h2>
        <p className="text-gray-400 mb-8 text-center">Select a package to continue generating videos.</p>
        
        <div className="space-y-4 mb-8">
          {creditOptions.map((option) => (
            <div
              key={option.credits}
              onClick={() => setSelectedCredits(option.credits)}
              className={`relative p-5 border-2 rounded-lg cursor-pointer transition-all ${
                selectedCredits === option.credits ? 'border-indigo-500 bg-gray-700' : 'border-gray-600 hover:border-indigo-600'
              }`}
            >
              {option.bestValue && (
                <div className="absolute -top-3 right-4 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full">
                  BEST VALUE
                </div>
              )}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xl font-semibold">{option.credits} Credits</p>
                  {option.bestValue && <p className="text-sm text-yellow-400">Includes 20% bonus!</p>}
                </div>
                <p className="text-2xl font-bold">${option.price}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleConfirm}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          Purchase {selectedCredits} Credits
        </button>
      </div>
    </div>
  );
};

export default CreditModal;
