import { professionalPrompts } from './professional';
import { lifestylePrompts } from './lifestyle';
import { travelPrompts } from './travel';
import { fitnessPrompts } from './fitness';
import { fashionModelingPrompts } from './fashion-modeling';
import { creativeFantasyPrompts } from './creative-fantasy';
import { cinematicPrompts } from './cinematic';
import { retroPrompts } from './retro';
import { trendyViralPrompts } from './trendy-viral';
import { minimalStudioPrompts } from './minimal-studio';

export type PromptCategory =
  | 'Storefronts'
  | 'Marketing'
  | 'Events'
  | 'Restaurants'
  | 'Offices'
  | 'Retail'
  | 'Signage'
  | 'Products';

export type PromptPreset = {
  id: string;
  label: string;
  prompt: string;
};

// Simple text rendering prompts for now
const storefrontPrompts: PromptPreset[] = [
  { id: 'bookstore', label: 'Bookstore', prompt: 'Bookstore window display with "New Arrivals This Week" sign, "Best-Selling Novels Here" shelf tag, and colorful "Author Meet And Greet on Saturday" poster.' },
  { id: 'coffee', label: 'Coffee Shop', prompt: 'Coffee shop storefront with large window sign reading "Fresh Roasted Daily", chalkboard menu showing "Today\'s Special: Lavender Latte", and hanging banner saying "Grand Opening Sale".' },
  { id: 'bakery', label: 'Bakery', prompt: 'Bakery storefront with window sign "Fresh Baked Daily", door decal "Open Early 6 AM", and sidewalk A-frame board advertising "Artisan Breads & Pastries".' }
];

const marketingPrompts: PromptPreset[] = [
  { id: 'sale', label: 'Sale Banner', prompt: 'Retail store window with large "50% Off Summer Collection" banner, "New Arrivals Weekly" door cling, and "Fashion Forward" hanging sign.' },
  { id: 'promo', label: 'Promotional', prompt: 'Event promotional setup with "Grand Opening Weekend" banner, "Free Samples All Day" sign, and "Register to Win Prizes" display board.' }
];

export const PROMPT_LIBRARY: Record<PromptCategory, PromptPreset[]> = {
  Storefronts: storefrontPrompts,
  Marketing: marketingPrompts,
  Events: marketingPrompts,
  Restaurants: storefrontPrompts,
  Offices: storefrontPrompts,
  Retail: marketingPrompts,
  Signage: storefrontPrompts,
  Products: marketingPrompts,
};

export const ALL_CATEGORIES = Object.keys(PROMPT_LIBRARY) as PromptCategory[];

export function getPromptsByCategory(cat: PromptCategory): PromptPreset[] {
  return PROMPT_LIBRARY[cat] ?? [];
}

export function getRandomPrompt(): {
  category: PromptCategory;
  preset: PromptPreset;
} {
  const cats = ALL_CATEGORIES;
  const cat = cats[Math.floor(Math.random() * cats.length)];
  const list = PROMPT_LIBRARY[cat];
  const preset = list[Math.floor(Math.random() * list.length)];

  return { category: cat, preset };
}
