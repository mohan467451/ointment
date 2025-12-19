
export enum Sentiment {
  GOOD = 'Good',
  BAD = 'Bad'
}

export interface AIAnalysis {
  sentiment: Sentiment;
  rating: number; // 1 to 5
  summary: string;
}

export interface Review {
  id: string;
  productName: string;
  customerName: string;
  content: string;
  userRating: number;
  aiSentiment: Sentiment;
  aiRating: number;
  aiSummary: string;
  timestamp: number;
}

export interface DashboardStats {
  totalReviews: number;
  averageRating: number;
  goodCount: number;
  badCount: number;
}
