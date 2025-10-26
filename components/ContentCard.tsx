
import React, { useState } from 'react';
import { FinalContent, SocialPlatform, AspectRatio } from '../types';

interface PlatformConfig {
    name: string;
    // Fix: Replaced JSX.Element with React.ReactElement to resolve issues with the JSX namespace.
    icon: React.ReactElement;
    aspectRatio: AspectRatio;
}

interface ContentCardProps {
    platform: PlatformConfig;
    content: FinalContent | null;
    isLoading: boolean;
}

const ShimmerPlaceholder: React.FC<{className?: string}> = ({className}) => (
    <div className={`
        bg-slate-700 
        relative overflow-hidden 
        before:absolute before:inset-0 
        before:-translate-x-full 
        before:animate-[shimmer_2s_infinite] 
        before:bg-gradient-to-r 
        before:from-transparent before:via-slate-600/80 before:to-transparent
        ${className}`
    } />
);

export const ContentCard: React.FC<ContentCardProps> = ({ platform, content, isLoading }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (content?.text) {
            navigator.clipboard.writeText(content.text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    const getAspectRatioClass = (ratio: AspectRatio) => {
        switch(ratio) {
            case '1:1': return 'aspect-square';
            case '16:9': return 'aspect-video';
            case '4:3': return 'aspect-[4/3]';
            default: return 'aspect-square';
        }
    };

    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 flex flex-col">
            <div className="p-4 flex items-center gap-3 border-b border-slate-700">
                <span className="text-sky-400">{platform.icon}</span>
                <h3 className="font-bold text-lg text-slate-200">{platform.name}</h3>
            </div>
            <div className="p-4 flex-grow">
                {isLoading && !content ? (
                    <div className="space-y-4">
                        <ShimmerPlaceholder className={`w-full rounded-md ${getAspectRatioClass(platform.aspectRatio)}`} />
                        <ShimmerPlaceholder className="h-4 w-full rounded" />
                        <ShimmerPlaceholder className="h-4 w-5/6 rounded" />
                        <ShimmerPlaceholder className="h-4 w-3/4 rounded" />
                    </div>
                ) : content ? (
                    <div className="space-y-4">
                        {content.imageUrl ? (
                            <img 
                                src={content.imageUrl} 
                                alt={`${platform.name} post illustration`}
                                className={`w-full rounded-md object-cover ${getAspectRatioClass(platform.aspectRatio)} bg-slate-700`}
                            />
                        ) : (
                           <ShimmerPlaceholder className={`w-full rounded-md ${getAspectRatioClass(platform.aspectRatio)}`} />
                        )}
                        <p className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">{content.text}</p>
                    </div>
                ) : (
                    <div className={`flex items-center justify-center w-full rounded-md bg-slate-700/50 text-slate-500 ${getAspectRatioClass(platform.aspectRatio)}`}>
                        <p>Content will appear here</p>
                    </div>
                )}
            </div>
             {content && !isLoading && (
                <div className="p-4 border-t border-slate-700 mt-auto">
                    <button
                        onClick={handleCopy}
                        className="w-full bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-2 px-4 rounded-md transition-colors text-sm"
                    >
                        {copied ? 'Copied!' : 'Copy Text'}
                    </button>
                </div>
            )}
        </div>
    );
};
