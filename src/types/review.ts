export type ReviewSource = 'instagram' | 'website';

export interface Review {
  id: string;
  authorName: string;
  productTitle: string;
  rating: number;
  text: string;
  bakeryReply?: string;
  followUp?: string;
  source: ReviewSource;
  imageUrl?: string;
  createdAt?: string;
}

export interface ReviewRequest {
  authorName: string;
  productTitle: string;
  rating: number;
  text: string;
}
