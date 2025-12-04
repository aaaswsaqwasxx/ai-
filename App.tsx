import React, { useState } from 'react';
import Uploader from './components/Uploader';
import ResultCard from './components/ResultCard';
import { PORTRAIT_STYLES } from './constants';
import { GeneratedImage, GenerationStatus } from './types';
import { generatePortrait } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedImage[]>(
    PORTRAIT_STYLES.map(style => ({
      styleId: style.id,
      styleName: style.name,
      imageUrl: null,
      status: 'idle' as GenerationStatus
    }))
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageSelected = async (base64: string) => {
    setOriginalImage(base64);
    setIsProcessing(true);

    // Reset results
    const initialResults = PORTRAIT_STYLES.map(style => ({
      styleId: style.id,
      styleName: style.name,
      imageUrl: null,
      status: 'loading' as GenerationStatus
    }));
    setResults(initialResults);

    // Trigger generations in parallel (or sequential if rate limits are tight, but concurrent gives better UX)
    // We launch all promises but don't await them blocking the UI. Each will update state independently.
    PORTRAIT_STYLES.forEach(style => {
      triggerGeneration(style.id, base64, style.prompt);
    });
  };

  const triggerGeneration = async (styleId: string, base64: string, prompt: string) => {
    try {
      const generatedUrl = await generatePortrait(base64, prompt);
      
      setResults(prev => prev.map(item => 
        item.styleId === styleId 
          ? { ...item, status: 'success', imageUrl: generatedUrl } 
          : item
      ));
    } catch (error) {
      setResults(prev => prev.map(item => 
        item.styleId === styleId 
          ? { ...item, status: 'error', error: 'Failed to generate' } 
          : item
      ));
    } finally {
      // Check if all are done to stop main processing spinner (optional logic)
      setIsProcessing(prev => {
        // If we want to keep "isProcessing" true until EVERYTHING is done, we could check here.
        // For now, we'll let individual cards show their status.
        return true; 
      });
    }
  };

  const handleRetry = (styleId: string) => {
    if (!originalImage) return;
    
    // Set specific card to loading
    setResults(prev => prev.map(item => 
      item.styleId === styleId 
        ? { ...item, status: 'loading', error: undefined } 
        : item
    ));

    const style = PORTRAIT_STYLES.find(s => s.id === styleId);
    if (style) {
      triggerGeneration(styleId, originalImage, style.prompt);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setResults(PORTRAIT_STYLES.map(style => ({
      styleId: style.id,
      styleName: style.name,
      imageUrl: null,
      status: 'idle'
    })));
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30">
               P
             </div>
             <h1 className="text-xl font-bold tracking-tight text-white">AI Photo Studio</h1>
          </div>
          <div className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            Powered by Gemini Nano
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Intro */}
        {!originalImage && (
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6">
              Professional Portraits in Seconds
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
              Upload one photo, get 6 distinct professional studio styles instantly. 
              From corporate headshots to artistic oil paintings.
            </p>
          </div>
        )}

        {/* Upload Section */}
        {!originalImage ? (
          <Uploader onImageSelected={handleImageSelected} />
        ) : (
          <div className="flex justify-center mb-8">
            <button 
              onClick={handleReset}
              className="group flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full transition-all hover:border-indigo-500"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white">Upload New Photo</span>
            </button>
          </div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Always render the cards. If no image uploaded, they show 'idle' state, 
              but for better UX, maybe we hide them until upload? 
              Let's show placeholders if no upload for "preview" feel, or just hide.
              Given the design, let's only show when uploading.
          */}
          {originalImage && results.map((result) => (
            <ResultCard 
              key={result.styleId} 
              item={result} 
              onRetry={handleRetry}
            />
          ))}
        </div>

        {/* Empty State / Examples could go here if needed */}
      </main>

       <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-800 mt-12">
        <p>&copy; {new Date().getFullYear()} AI Photo Studio. Generated content may vary.</p>
      </footer>
    </div>
  );
};

export default App;
