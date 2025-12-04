export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface StyleConfig {
  id: string;
  name: string;
  description: string;
  prompt: string;
}

export interface GeneratedImage {
  styleId: string;
  styleName: string;
  imageUrl: string | null;
  status: GenerationStatus;
  error?: string;
}
