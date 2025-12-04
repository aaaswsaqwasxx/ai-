import React from 'react';
import { GeneratedImage } from '../types';

interface ResultCardProps {
  item: GeneratedImage;
  onRetry: (styleId: string) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ item, onRetry }) => {
  const handleDownload = () => {
    if (item.imageUrl) {
      const link = document.createElement('a');
      link.href = item.imageUrl;
      link.download = `portrait-${item.styleName.toLowerCase().replace(/\s+/g, '-')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="group relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-slate-800 border border-slate-700 shadow-xl transition-all hover:border-slate-500">
      
      {/* Background / Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        {item.status === 'idle' && (
          <div className="text-slate-500 text-center">
            <span className="block text-sm font-medium mb-1">{item.styleName}</span>
            <span className="text-xs opacity-60">Waiting to start...</span>
          </div>
        )}

        {item.status === 'loading' && (
          <div className="flex flex-col items-center animate-pulse">
            <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-3"></div>
            <span className="text-xs text-indigo-400 font-medium tracking-wide">GENERATING...</span>
          </div>
        )}

        {item.status === 'error' && (
          <div className="text-center px-4">
            <div className="text-rose-500 mb-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <p className="text-xs text-rose-300 mb-3">Generation Failed</p>
            <button 
              onClick={() => onRetry(item.styleId)}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-xs text-white rounded-full transition-colors"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Actual Image Layer */}
      {item.status === 'success' && item.imageUrl && (
        <>
          <img 
            src={item.imageUrl} 
            alt={item.styleName} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
             <p className="text-white font-medium text-sm mb-2">{item.styleName}</p>
             <button 
                onClick={handleDownload}
                className="w-full py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
             >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download
             </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultCard;
