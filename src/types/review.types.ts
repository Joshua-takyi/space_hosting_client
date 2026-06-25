export interface ReviewResponse {
    id: string;
    venue_id: string;
    user_id: string;
    booking_id: string;
    rating: number;
    comment?: string;
    reviewer_name: string;
    reviewer_avatar?: string;
    created_at: string;
    cleanliness_rating: number | null;
    location_rating: number | null;
    value_rating: number | null;
    amenities_rating: number | null;
    communication_rating: number | null;
    host_response: string | null;
    host_response_at: string | null;
    is_visible: boolean;
    review_images: string[];
}

export interface CreateReviewRequest {
    booking_id: string;
    rating: number;
    comment?: string;
    cleanliness_rating?: number;
    location_rating?: number;
    value_rating?: number;
    amenities_rating?: number;
    communication_rating?: number;
}

export interface VenueRatingStatsResponse {
    review_count: number;
    average_rating: number;
}

export interface AdminReviewResponse {
    id: string;
    venue_id: string;
    venue_name: string;
    reviewer_name: string;
    rating: number;
    comment?: string;
    created_at: string;
}
