
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-slate-700/50">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-300">
          AI Social Content Generator
        </h1>
      </div>
    </header>
  );
};
