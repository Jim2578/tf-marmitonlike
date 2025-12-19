export interface RecipesResponse {
  count: number;
  results: Recipe[];
}

export interface RecipeCard {
  id: number;
  name: string;
  slug: string;
  description: string;
  thumbnailUrl: string;
  totalTimeMinutes: number;
  servings: number;
  rating: number;
}


export interface Recipe {
  id: number;
  name: string;
  slug: string;
  description: string;
  
  thumbnail_url: string;
  videoUrl?: string;
  servings: number;
  prepTimeMinutes: number;
  totalTimeMinutes: number;
  nutrition?: Nutrition;
  ingredients: Ingredient[];
  instructions: Instruction[];
  keywords: string;
  tags: Tags[];
}

export interface Ingredient {
  id: number;
  name: string;
  quantity?: string;
  unit?: string;
  note?: string;
}

export interface Instruction {
  display_text: string;
}

export interface Nutrition {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface Tags {
  display_name: string;
  name: string;
}
