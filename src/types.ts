export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: "Curry" | "Dal" | "Bread" | "Dry" | "Side" | "Special";
  englishName: string;
  description: string;
  isVegetarian: boolean;
  spicyLevel: 1 | 2 | 3;
}

export interface Review {
  id?: string;
  authorName: string;
  authorEmail: string;
  rating: number;
  comment: string;
  recommendedDishes: string; // Comma separated list of names
  createdAt: string; // ISO String
  userId: string;
}

export interface DhabaStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number };
}
