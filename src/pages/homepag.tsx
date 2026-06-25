import { Categories } from "@/components/landing/categories";
import { FeaturedVenues } from "@/components/landing/featured-venues";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Testimonials } from "@/components/landing/testimonials";

export default function HomePage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Hero />
            <Categories />
            <FeaturedVenues />
            <HowItWorks />
            <Testimonials />
        </main>
    );
}
