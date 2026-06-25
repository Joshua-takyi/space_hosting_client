export interface ChartPoint {
    label: string;
    value: number;
}

export interface DeltaResponse {
    value: string;
    trend: "up" | "down" | "neutral";
}

export interface AdminOverviewResponse {
    total_users: number;
    total_venues: number;
    total_bookings: number;
    total_revenue: number;
    revenue_delta: DeltaResponse;
    users_delta: DeltaResponse;
    venues_delta: DeltaResponse;
    bookings_delta: DeltaResponse;
}

export interface HostOverviewResponse {
    total_venues: number;
    active_venues: number;
    total_views: number;
    total_bookings: number;
    total_revenue: number;
    revenue_delta: DeltaResponse;
    bookings_delta: DeltaResponse;
}

export interface StatusCountResponse {
    status: string;
    count: number;
}

export interface RecentBookingResponse {
    id: string;
    venue_name: string;
    guest_name: string;
    status: string;
    amount: number;
    currency: string;
    created_at: string;
}

export interface PayoutOverviewResponse {
    pending_amount: number;
    pending_count: number;
    processing_amount: number;
    processing_count: number;
    held_amount: number;
    held_count: number;
    failed_amount: number;
    failed_count: number;
}

export interface AdminStatusBreakdownResponse {
    user_roles: StatusCountResponse[];
    user_status: StatusCountResponse[];
    venue_status: StatusCountResponse[];
    payout_overview: PayoutOverviewResponse;
}

export interface TopVenueResponse {
    id: string;
    name: string;
    city: string;
    bookings: number;
    revenue: number;
}

export interface TopCategoryResponse {
    id: string;
    name: string;
    bookings: number;
    revenue: number;
}

export interface TopCityResponse {
    city: string;
    venue_count: number;
    bookings: number;
    revenue: number;
}

export interface PlatformRatesResponse {
    cancellation_rate: number;
    refund_rate: number;
    failure_rate: number;
}

export interface RatingOverviewResponse {
    total_reviews: number;
    average_rating: number;
    five_star: number;
    four_star: number;
    three_star: number;
    two_star: number;
    one_star: number;
}

export interface AdminLeaderboardsResponse {
    top_venues: TopVenueResponse[];
    top_categories: TopCategoryResponse[];
    top_cities: TopCityResponse[];
    rates: PlatformRatesResponse;
    ratings: RatingOverviewResponse;
}

export interface HostVenueBreakdownResponse {
    id: string;
    name: string;
    status: string;
    views: number;
    bookings: number;
    revenue: number;
    average_rating: number;
    review_count: number;
}
