import { mockCategories } from "@/lib/mockup/data";
import Wrapper from "../wrapper";
import { Link } from "react-router-dom";

export function Categories() {
    return (
        <section className="border-y border-border bg-background/90 backdrop-blur-md sticky top-16 z-40">
            <Wrapper className="">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3.5">
                    {mockCategories.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/venues?category=${cat.slug}`}
                            className="flex items-center gap-2 px-4 py-2 rounded-full shrink-0 border border-border bg-card text-muted-foreground hover:text-accent-foreground hover:border-primary/40 hover:bg-accent transition-colors"
                        >
                            <span className="text-base leading-none">{cat.emoji}</span>
                            <span className="text-xs font-semibold whitespace-nowrap">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </Wrapper>
        </section>
    );
}
