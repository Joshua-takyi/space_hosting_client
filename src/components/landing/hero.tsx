import { useCategories } from "@/hooks/use-categories";
import { SearchBar } from "./search-bar";
import Wrapper from "../wrapper";

export function Hero() {
    const { data } = useCategories();
    const categories = data?.data || [];

    return (
        <section className="relative overflow-hidden h-[40dvh]">
            {/* Soft atmospheric washes */}
            <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-32 -right-24 size-[480px] rounded-full bg-accent/70 blur-3xl" />
                <div className="absolute top-48 -left-32 size-[400px] rounded-full bg-sand/80 blur-3xl" />
            </div>

            <Wrapper className="h-full flex flex-col justify-center">
                {/* Search bar — full width below the split */}
                <div className="mt-12 lg:mt-14">
                    <SearchBar categories={categories} />
                </div>
            </Wrapper>
        </section>
    );
}
