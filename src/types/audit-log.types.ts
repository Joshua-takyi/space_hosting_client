export type AuditAction =
    | "user.registered"
    | "user.role_changed"
    | "user.activated"
    | "user.deactivated"
    | "user.deleted"
    | "user.became_host"
    | "booking.created"
    | "booking.status_changed"
    | "booking.cancelled"
    | "payment.succeeded"
    | "payment.failed"
    | "payout.status_changed"
    | "venue.created"
    | "venue.status_changed"
    | "venue.deleted";

export type AuditEntityType = "user" | "booking" | "transaction" | "payout" | "venue";

export interface AuditLogResponse {
    id: string;
    actor_id?: string;
    actor_name?: string;
    actor_role: string;
    action: AuditAction;
    entity_type: AuditEntityType;
    entity_id?: string;
    metadata?: Record<string, unknown>;
    created_at: string;
}

export interface AuditLogFilterQuery {
    action?: string;
    entity_type?: string;
    actor_id?: string;
    date_from?: string;
    date_to?: string;
}
