import { StyleConfig } from './types';

export const PORTRAIT_STYLES: StyleConfig[] = [
  {
    id: 'professional',
    name: 'Professional Headshot',
    description: 'American corporate style, confident and polished.',
    prompt: `Transform the uploaded person into an American professional corporate style half-body portrait, preserving original facial features and identity.
    Background: Blue textured studio backdrop, soft natural light, slightly blurred (bokeh).
    Subject: Sharp focus, natural skin texture, clean and elegant composition.
    Attire: Professional minimalist business suit, refined and stylish.
    Expression: Relaxed, confident, natural, bright eyes, sincere smile.
    Overall Vibe: High definition, polished, and professional.`
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    description: 'Futuristic aesthetic with vibrant neon lighting.',
    prompt: `Reimagine the subject in a futuristic Cyberpunk setting. 
    Lighting: Dual-tone neon lighting (cyan and magenta) reflecting on the skin.
    Background: Blurred futuristic city street at night with neon signs.
    Attire: Tech-wear jacket or sleek modern clothing.
    Style: High contrast, cinematic look, digital art aesthetic, detailed skin texture.`
  },
  {
    id: 'vintage',
    name: 'Vintage Film',
    description: 'Classic black and white Hollywood glamour.',
    prompt: `Create a classic black and white film photography portrait.
    Style: 1950s Hollywood glamour, silver gelatin print look.
    Lighting: Dramatic chiaroscuro lighting, highlighting facial structure.
    Texture: Subtle film grain, soft focus vignette.
    Attire: Classic vintage clothing, timeless elegance.`
  },
  {
    id: 'nature',
    name: 'Golden Hour',
    description: 'Warm, outdoor lifestyle photography.',
    prompt: `Generate a lifestyle portrait taken during golden hour outdoors.
    Background: Soft focus park or nature scene with warm sunlight filtering through trees (backlit).
    Lighting: Warm, glowing, soft, flattering natural light.
    Attire: Smart casual, light colors, comfortable linen or cotton texture.
    Vibe: Dreamy, airy, optimistic, organic.`
  },
  {
    id: 'artistic',
    name: 'Oil Painting',
    description: 'Classical fine art oil painting style.',
    prompt: `Transform the image into a high-quality classical oil painting.
    Style: Reminiscent of Renaissance or Baroque portraiture.
    Technique: Visible brushstrokes, rich textures, deep colors.
    Lighting: Soft, directional window light typical of Vermeer or Rembrandt.
    Attire: Timeless, draped fabric or classic collar.`
  },
  {
    id: 'fashion',
    name: 'High Fashion',
    description: 'Minimalist editorial magazine cover style.',
    prompt: `Create a high-fashion editorial magazine shot.
    Background: Solid, neutral colored seamless paper (beige or light grey).
    Lighting: High-key fashion lighting, minimal shadows, very sharp.
    Attire: Avant-garde or very sleek modern fashion statement piece.
    Pose: Strong, model-like presence.
    Vibe: Chic, expensive, minimalist, clean lines.`
  }
];
