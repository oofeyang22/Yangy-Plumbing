import ReviewCarousel, { Review } from "./Carousel";
import { ScaleIn, FadeIn } from "@/components/AnimatedSection";

const reviews: Review[] = [
  {
    id: 1,
    name: "Amara Okafor",
    role: "Product Designer",
    rating: 5,
    text: "Always responsive and arrives on time. Highly recommend!",
  },
  {
    id: 2,
    name: "Daniel Chen",
    role: "Founder, Loopwork",
    rating: 5,
    text: "He helped me fix my water heater in mins.",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Engineering Lead",
    rating: 4,
    text: "Quick response. Top-notch customer relations",
  },
  {
    id: 4,
    name: "Tom Fischer",
    role: "Freelance Developer",
    rating: 5,
    text: "He is very professional and friendly!",
  },
  {
    id: 5,
    name: "Sofia Martins",
    role: "Marketing Director",
    rating: 5,
    text: "If you ever need a plumber, he should be at top of your list",
  },
];

export default function Reviews() {
  return (
    <FadeIn>
    <main className="mx-auto max-w-5xl px-6 py-16 relative bottom-60">
      <h2 className="mb-10 text-center text-2xl font-semibold text-neutral-900">
        What our customers say
      </h2>
      <ReviewCarousel reviews={reviews} autoPlayInterval={4000} slidesPerView={3} />
    </main>
    </FadeIn>
  );
}