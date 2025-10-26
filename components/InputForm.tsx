
import React, { useState } from 'react';
import { TONES } from '../constants';
import { Tone } from '../types';
import { Spinner } from './Spinner';

interface InputFormProps {
  onSubmit: (idea: string, tone: Tone) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [idea, setIdea] = useState<string>('');
  const [tone, setTone] = useState<Tone>(Tone.Professional);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(idea, tone);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700">
      <div>
        <label htmlFor="idea" className="block text-sm font-medium text-slate-300 mb-2">
          Content Idea
        </label>
        <textarea
          id="idea"
          rows={4}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          disabled={isLoading}
          className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition disabled:opacity-50"
          placeholder="e.g., A product launch for a new AI-powered productivity app..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Tone of Voice
        </label>
        <div className="flex flex-wrap gap-3">
          {TONES.map((t) => (
            <div key={t}>
              <input
                type="radio"
                id={t}
                name="tone"
                value={t}
                checked={tone === t}
                onChange={() => setTone(t)}
                disabled={isLoading}
                className="sr-only"
              />
              <label
                htmlFor={t}
                className={`px-4 py-2 rounded-full cursor-pointer transition text-sm font-semibold ${
                  tone === t
                    ? 'bg-sky-500 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {t}
              </label>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-md"
      >
        {isLoading ? (
          <>
            <Spinner />
            Generating...
          </>
        ) : (
          'Generate Content'
        )}
      </button>
    </form>
  );
};
