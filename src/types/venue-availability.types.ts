export interface BlockedDate {
    id: string;
    venue_id: string;
    date: string;
    is_available: boolean;
    reason?: string;
}

export interface SetAvailabilityRequest {
    date: string;
    is_available: boolean;
    reason?: string;
}

export interface BulkBlockRequest {
    start_date: string;
    end_date: string;
    reason?: string;
}
