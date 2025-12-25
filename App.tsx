
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { WordData } from './types';
import { GeminiService } from './services/geminiService';
import WordCard from './components/WordCard';

const INITIAL_WORDS: WordData[] = [
  {
    word: "Resilient",
    phonetic: "rɪˈzɪliənt",
    translation: "有韧性的",
    definition: "Able to withstand or recover quickly from difficult conditions.",
    exampleEn: "She is a resilient woman who beat the odds.",
    exampleCn: "她是一个克服了重重困难、富有韧性的女性。",
    imageUrl: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=400"
  }
];

const App: React.FC = () => {
  const [words, setWords] = useState<WordData[]>(INITIAL_WORDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const gemini = useMemo(() => new GeminiService(), []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    try {
      const details = await gemini.fetchWordDetails(searchQuery);
      const image = await gemini.generateImage(details.word, details.definition);
      
      const newWord: WordData = {
        ...details,
        imageUrl: image,
        isGenerated: true
      };

      setWords(prev => [newWord, ...prev]);
      setCurrentIndex(0);
      setIsFlipped(false);
      setSearchQuery("");
    } catch (err) {
      console.error(err);
      setError("无法生成单词卡，请检查拼写或重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const nextCard = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleSpeak = useCallback((text: string) => {
    gemini.speak(text).catch(err => console.error("Speech Error", err));
  }, [gemini]);

  return (
    <div className="min-h-screen bg-[#FDFDFF] flex flex-col items-center py-10 px-4">
      {/* Reverted Header Icon to Version 1 */}
      <header className="w-full max-w-md flex items-center justify-between mb-12">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-brain"></i>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">LingoVisual</h1>
        </div>
        
        <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-50 text-slate-500 text-xs font-bold">
          进度: <span className="text-indigo-600">{currentIndex + 1}</span> / {words.length}
        </div>
      </header>

      {/* Reverted Search Bar Style (Version 1) */}
      <form onSubmit={handleSearch} className="w-full max-w-sm mb-12 relative">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="输入新单词 (如: Serendipity)"
          className="w-full px-5 py-3 rounded-2xl bg-white shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all pr-12"
          disabled={isLoading}
        />
        <button 
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-indigo-500 hover:text-indigo-700 disabled:text-slate-300"
          disabled={isLoading}
        >
          {isLoading ? (
            <i className="fa-solid fa-spinner fa-spin"></i>
          ) : (
            <i className="fa-solid fa-plus-circle text-xl"></i>
          )}
        </button>
      </form>

      {error && (
        <div className="mb-8 p-4 bg-rose-50 text-rose-600 rounded-2xl text-xs font-bold border border-rose-100 animate-pulse">
          <i className="fa-solid fa-triangle-exclamation mr-2"></i>
          {error}
        </div>
      )}

      {/* Main Flashcard Interaction Area */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-sm">
        <WordCard 
          wordData={words[currentIndex]} 
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
          onSpeak={handleSpeak}
        />

        {/* Reverted Floating Controls to Version 1 */}
        <div className="mt-12 flex items-center space-x-6">
          <button 
            onClick={prevCard}
            disabled={currentIndex === 0}
            className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-indigo-600 disabled:opacity-30 disabled:hover:text-slate-600 transition-all border border-slate-100"
          >
            <i className="fa-solid fa-arrow-left text-lg"></i>
          </button>
          
          <button 
            onClick={() => setIsFlipped(!isFlipped)}
            className="px-8 py-4 rounded-full bg-indigo-600 text-white font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all min-w-[140px]"
          >
            {isFlipped ? '查看正面' : '查看释义'}
          </button>

          <button 
            onClick={nextCard}
            disabled={currentIndex === words.length - 1}
            className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-indigo-600 disabled:opacity-30 disabled:hover:text-slate-600 transition-all border border-slate-100"
          >
            <i className="fa-solid fa-arrow-right text-lg"></i>
          </button>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="mt-20 flex flex-col items-center">
        <div className="h-1 w-12 bg-slate-200 rounded-full mb-4"></div>
        <p className="text-slate-300 text-[10px] font-bold tracking-widest uppercase">
          Focus • Flip • Learn
        </p>
      </footer>
    </div>
  );
};

export default App;
