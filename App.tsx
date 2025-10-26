
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ContentCard } from './components/ContentCard';
import { generateSocialPosts, generateImage } from './services/geminiService';
import { Tone, SocialPlatform, FinalContent } from './types';
import { PLATFORMS, PLATFORM_CONFIG } from './constants';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const App: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState<Record<SocialPlatform, FinalContent> | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (idea: string, tone: Tone) => {
    if (!idea.trim()) {
      setError("Please enter an idea.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      // First, generate all the text content.
      const postsData = await generateSocialPosts(idea, tone);

      // Set initial content with text but without images to show text to the user ASAP.
      const initialContent: Record<SocialPlatform, FinalContent> = {
        linkedin: { text: postsData.linkedin.text, imageUrl: null },
        twitter: { text: postsData.twitter.text, imageUrl: null },
        instagram: { text: postsData.instagram.text, imageUrl: null },
      };
      setGeneratedContent(initialContent);
      
      // Then, generate images sequentially with a delay to avoid hitting rate limits.
      for (const [index, platform] of PLATFORMS.entries()) {
        const imageUrl = await generateImage(
          postsData[platform].imagePrompt, 
          PLATFORM_CONFIG[platform].aspectRatio
        );
        
        // Update the state for each platform as its image is generated.
        setGeneratedContent(prevContent => {
            if (!prevContent) return null;
            return {
                ...prevContent,
                [platform]: {
                    ...prevContent[platform],
                    imageUrl,
                },
            };
        });
        
        // Add a delay between requests to avoid rate limiting, but not after the last one.
        if (index < PLATFORMS.length - 1) {
            await sleep(5000); // 5-second delay
        }
      }

    } catch (e) {
      console.error(e);
      setError("Failed to generate content. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-slate-400 mb-8">
            Enter an idea, select a tone, and watch as AI drafts unique posts and images for LinkedIn, X (Twitter), and Instagram, perfectly optimized for each platform.
          </p>
          <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
        </div>

        {error && (
          <div className="max-w-3xl mx-auto mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">
            <p className="font-bold">An error occurred:</p>
            <p>{error}</p>
          </div>
        )}

        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {PLATFORMS.map(platform => (
            <ContentCard 
              key={platform}
              platform={PLATFORM_CONFIG[platform]}
              content={generatedContent?.[platform] ?? null}
              isLoading={isLoading}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;