"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export interface Review {
  id: string | number;
  name: string;
  role?: string;
  avatarUrl?: string;
  rating?: number; // 1-5
  text: string;
}

interface ReviewCarouselProps {
  reviews: Review[];
  autoPlayInterval?: number;
  slidesPerView?: number;
}

export default function ReviewCarousel({
  reviews,
  autoPlayInterval = 4000,
  slidesPerView = 3,
}: ReviewCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleSlides, setVisibleSlides] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);


  useEffect(() => {
    const computeSlides = () => {
      const w = window.innerWidth;
      if (w < 640) return 1;
      if (w < 1024) return Math.min(2, slidesPerView);
      return slidesPerView;
    };
    const onResize = () => setVisibleSlides(computeSlides());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [slidesPerView]);

  const maxIndex = Math.max(0, reviews.length - visibleSlides);

  const clamp = useCallback(
    (i: number) => {
      if (i < 0) return maxIndex; 
      if (i > maxIndex) return 0; 
      return i;
    },
    [maxIndex]
  );

  const goNext = useCallback(() => setIndex((i) => clamp(i + 1)), [clamp]);
  const goPrev = useCallback(() => setIndex((i) => clamp(i - 1)), [clamp]);
  const goTo = (i: number) => setIndex(clamp(i));


  useEffect(() => {
    if (!autoPlayInterval || isPaused || reviews.length <= visibleSlides) return;
    timerRef.current = setInterval(goNext, autoPlayInterval);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoPlayInterval, isPaused, goNext, reviews.length, visibleSlides]);

 
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  if (!reviews.length) return null;

  const trackOffset = (100 / visibleSlides) * index;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"

    >
      {/* Track viewport */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${trackOffset}%)` }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="shrink-0 px-3"
              style={{ width: `${100 / visibleSlides}%` }}
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows */}
      {reviews.length > visibleSlides && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-md hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-900 disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-md hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-900 disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {reviews.length > visibleSlides && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-neutral-900" : "w-2 bg-neutral-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div>
        {review.rating !== undefined && (
          <div className="mb-3 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < review.rating! ? "fill-amber-400 text-amber-400" : "text-neutral-200"
                }`}
              />
            ))}
          </div>
        )}
        <p className="text-sm leading-relaxed text-neutral-700">&ldquo;{review.text}&rdquo;</p>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {review.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.avatarUrl}
            alt={review.name}
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
            {review.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-neutral-900">{review.name}</p>
          {review.role && <p className="text-xs text-neutral-500">{review.role}</p>}
        </div>
      </div>
    </div>
  );
}