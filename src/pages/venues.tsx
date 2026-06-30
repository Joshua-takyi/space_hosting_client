import { QueryError } from "@/components/ui/query-error";
import { useAdminVenues } from "@/hooks";
import { venueColumns } from "@/components/venue/column/venue-column";
import { DataTable } from "@/components/datatable";
import Loader from "@/components/loader";
import { useNavigate } from "react-router-dom";

export default function PrivateVenues() {
    const { data: adminVenues, isLoading, error } = useAdminVenues();
    const navigate = useNavigate();
    return (
        <main>
            {isLoading ? (
                <div className="mt-6 text-center">
                    <Loader size={32} />
                </div>
            ) : adminVenues && adminVenues.data.length > 0 ? (
                <div className="mt-6">
                    <DataTable columns={venueColumns} data={adminVenues.data} title="Venues" />
                </div>
            ) : error ? (
                <div className="mt-6 text-center text-destructive">
                    <QueryError error={error} title="Failed to load venues" />
                </div>
            ) : (
                <div className="mt-6 text-center text-muted-foreground">
                    <p>No venues found.</p>
                </div>
            )}
        </main>
    );
}
