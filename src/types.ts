export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  rating: number;
  priceRange: string;
  address: string;
  recommendedMenu: string[];
  mood: string[];
  imageUrl: string;
}

export interface RecommendationParams {
  location?: string;
  cuisine?: string;
  mood?: string;
  priceRange?: string;
}
