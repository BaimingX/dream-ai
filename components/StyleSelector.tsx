import React from 'react';
import { AnalysisStyle } from '../types';

interface StyleSelectorProps {
  onSelect: (style: AnalysisStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-col space-y-2 mt-2 max-w-[85%] animate-fade-in-up">
      <p className="text-xs text-gray-500 mb-1 ml-1">请选择一种解析风格：</p>
      <div className="grid grid-cols-1 gap-2">
        {Object.values(AnalysisStyle).map((style) => (
          <button
            key={style}
            onClick={() => onSelect(style)}
            className="w-full text-left px-4 py-3 bg-white hover:bg-gray-50 active:bg-gray-100 rounded-xl border border-gray-200 shadow-sm text-sm text-gray-700 transition-all flex items-center justify-between group"
          >
            <span>{style}</span>
            <span className="opacity-0 group-hover:opacity-100 text-gray-400 transition-opacity">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;