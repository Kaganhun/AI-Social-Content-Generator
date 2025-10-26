
export enum Tone {
  Professional = 'Professional',
  Witty = 'Witty',
  Urgent = 'Urgent',
}

export type SocialPlatform = 'linkedin' | 'twitter' | 'instagram';

export type AspectRatio = '1:1' | '16:9' | '4:3' | '9:16' | '3:4';

export interface PostData {
  text: string;
  imagePrompt: string;
}

export interface GeneratedPosts {
  linkedin: PostData;
  twitter: PostData;
  instagram: PostData;
}

export interface FinalContent {
  text: string;
  imageUrl: string | null;
}
