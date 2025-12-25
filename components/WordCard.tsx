
import React from 'react';
import { WordData } from '../types';

interface WordCardProps {
  wordData: WordData;
  isFlipped: boolean;
  onFlip: () => void;
  onSpeak: (text: string) => void;
}

const WordCard: React.FC<WordCardProps> = ({ wordData, isFlipped, onFlip, onSpeak }) => {
  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSpeak(wordData.word);
  };

  return (
    <div 
      className="relative w-full max-w-sm h-[480px] perspective-1000 cursor-pointer group"
      onClick={onFlip}
    >
      <div className={`relative w-full h-full card-inner ${isFlipped ? 'card-flipped' : ''}`}>
        
        {/* Front Side: ONLY Word, Phonetic, and Pronounce */}
        <div 
          className="absolute inset-0 backface-hidden bg-white rounded-[2rem] flex flex-col items-center justify-center p-10 border border-slate-100 shadow-xl transition-all group-hover:shadow-indigo-100/40"
          style={{ transform: 'translateZ(1px)' }}
        >
          <button 
            onClick={handleSpeak}
            className="absolute top-8 right-8 w-14 h-14 flex items-center justify-center text-indigo-500 hover:text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100/50 rounded-2xl transition-all active:scale-90"
            title="Listen"
          >
            <i className="fa-solid fa-volume-high text-2xl"></i>
          </button>
          
          <h2 className="text-5xl font-black text-slate-800 mb-6 tracking-tight break-words text-center w-full">
            {wordData.word}
          </h2>
          <div className="px-6 py-2 bg-slate-50 rounded-full border border-slate-100">
            <p className="text-xl text-slate-400 font-mono">
              [{wordData.phonetic}]
            </p>
          </div>
          
          <div className="absolute bottom-10 flex flex-col items-center text-slate-300">
            <i className="fa-solid fa-repeat mb-2 text-xs"></i>
            <span className="text-[10px] tracking-[0.3em] font-black uppercase">Click to flip</span>
          </div>
        </div>

        {/* Back Side: Image, Translation, Definition, Example */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-[2rem] flex flex-col border border-slate-100 overflow-hidden shadow-xl">
          {/* Visual Mnemonic */}
          <div className="h-52 w-full relative bg-slate-50">
            {wordData.imageUrl ? (
              <img 
                src={wordData.imageUrl} 
                alt={wordData.word} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <i className="fa-solid fa-image text-slate-200 text-5xl"></i>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
          </div>
          
          <div className="p-8 flex-1 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-4xl font-black text-indigo-600 tracking-tight">{wordData.translation}</h3>
              <button 
                onClick={handleSpeak}
                className="text-slate-300 hover:text-indigo-500 transition-colors p-2"
              >
                <i className="fa-solid fa-volume-high text-lg"></i>
              </button>
            </div>
            
            <p className="text-slate-500 text-sm leading-relaxed mb-6 text-left border-l-4 border-indigo-100 pl-4 italic">
              {wordData.definition}
            </p>
            
            <div className="bg-slate-50/80 p-5 rounded-2xl text-left border border-slate-100 mt-auto">
              <p className="text-sm font-bold text-slate-800 mb-2 leading-snug">{wordData.exampleEn}</p>
              <p className="text-xs text-slate-500 font-medium">{wordData.exampleCn}</p>
            </div>
          </div>
          
          <div className="py-2.5 bg-indigo-600 text-white text-[9px] font-black tracking-[0.4em] uppercase text-center shrink-0">
            AI Enhanced Learning
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default WordCard;
