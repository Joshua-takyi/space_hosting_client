import { AmenityFormDialog } from "@/components/attributes/amenity-form-dialog";
import { CategoryFormDialog } from "@/components/attributes/category-dialog";
import { amenityColumn } from "@/components/attributes/columns/amenity-column";
import { CategoryColumns } from "@/components/attributes/columns/category-column";
import { DataTable } from "@/components/datatable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAmenities } from "@/hooks/use-amenities";
import { useCategories } from "@/hooks/use-categories";
import { useState } from "react";

const TRIGGERS = ["Categories", "Amenities"] as const;
type Tab = (typeof TRIGGERS)[number];

export default function Attributes() {
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isAmenityOpen, setIsAmenityOpen] = useState(false);

    const [activeTab, setActiveTab] = useState<Tab>("Categories");
    const { data: categories, isLoading: categoriesLoading } = useCategories({
        enabled: activeTab === "Categories",
    });

    const { data: amenities, isLoading: amenitiesLoading } = useAmenities({
        enabled: activeTab === "Amenities",
    });

    return (
        <main>
            <Card>
                <CardContent>
                    <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as Tab)}>
                        <div className="flex justify-end gap-5">
                            <TabsList>
                                {TRIGGERS.map((trigger) => (
                                    <TabsTrigger key={trigger} value={trigger}>
                                        {trigger}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                            <Button onClick={() => (activeTab === "Categories" ? setIsCategoryOpen(true) : setIsAmenityOpen(true))}>
                                New {activeTab === "Categories" ? "Category" : "Amenity"}
                            </Button>
                        </div>

                        <TabsContent value="Categories">
                            <DataTable columns={CategoryColumns("categories")} data={categories?.data ?? []} isLoading={categoriesLoading} />
                        </TabsContent>

                        <TabsContent value="Amenities">
                            <DataTable columns={amenityColumn} data={amenities?.data ?? []} isLoading={amenitiesLoading} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
            <AmenityFormDialog open={isAmenityOpen} onOpenChange={setIsAmenityOpen} />
            <CategoryFormDialog open={isCategoryOpen} onOpenChange={setIsCategoryOpen} />
        </main>
    );
}
