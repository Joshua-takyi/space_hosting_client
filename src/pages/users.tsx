import { userColumns } from "@/components/users/columns/user-columns";
import { useAdminUsers } from "@/hooks";
import { lazy, Suspense, useState } from "react";

const UsersTable = lazy(() => import("@/components/datatable").then((module) => ({ default: module.DataTable })));

export default function UsersPage() {
    const [page, setPage] = useState(1);
    const { data: users, isLoading } = useAdminUsers();
    return (
        <main>
            <Suspense fallback={<div>Loading...</div>}>
                <UsersTable columns={userColumns} data={users?.data || []} isLoading={isLoading} />
            </Suspense>
        </main>
    );
}
