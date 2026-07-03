'use client';

import { useState } from 'react';
import { testimonials, type Testimonial } from '@/components/Ratings' // adjust this import to match wherever Ratings.tsx lives in your project (e.g. '@/data/Ratings')
import Image from 'next/image';
import { FadeIn } from '@/components/AnimatedSection';
const STEP = 4;
const INITIAL = 8;
const MAX = 20;

const AVATAR_COLORS = ['#14293D', '#2F7A6F', '#A9633B', '#3E5C76', '#5C8374', '#8B5E3C'];

function colorForName(name: string) {
  const sum = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill={i < rating ? '#A9633B' : 'none'}
          stroke={i < rating ? '#A9633B' : '#C7CDD1'}
          strokeWidth={1.5}
        >
          <path d="M10 1.5l2.59 5.25 5.79.84-4.19 4.08.99 5.77L10 14.77l-5.18 2.67.99-5.77L1.62 7.59l5.79-.84L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name, img }: Pick<Testimonial, 'name' | 'img'>) {
  if (img) {
    return (
        <div className="relative h-14 w-14">
  <Image
    src={img}
    alt={name}
    fill
    className="object-cover rounded-full ring-2 ring-offset-2 ring-[#A9633B]/40"
  />
</div>

    );
  }
  return (
    <div
      className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-semibold text-white ring-2 ring-offset-2 ring-[#A9633B]/40"
      style={{ backgroundColor: colorForName(name) }}
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <FadeIn>
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-[#DCE3E7] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3">
        <Avatar name={t.name} img={t.img} />
        <div>
          <p className="font-semibold text-[#14293D]">{t.name}</p>
          <StarRating rating={t.rating} />
        </div>
      </div>
      <p className="text-sm leading-relaxed text-[#3E5C76]">&ldquo;{t.testimonial}&rdquo;</p>
    </div>
    </FadeIn>
  );
}

export default function Testimonials() {
  const [visibleCount, setVisibleCount] = useState(INITIAL);
  const isMaxed = visibleCount >= MAX;

  const handleClick = () => {
    if (isMaxed) {
      setVisibleCount(INITIAL);
    } else {
      setVisibleCount((prev) => Math.min(prev + STEP, MAX));
    }
  };

  return (
    <main className="min-h-screen bg-[#EEF2F3] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#A9633B]">
            Customer Reviews
          </p>
          <h1 className="text-3xl font-bold text-[#14293D] sm:text-4xl">
            Testimonies from the people whose pipes we&apos;ve fixed
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.slice(0, visibleCount).map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={handleClick}
            className="rounded-full bg-[#14293D] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9633B] focus-visible:ring-offset-2 cursor-pointer"
          >
            {isMaxed ? 'Show less' : 'Show more'}
          </button>
        </div>
      </div>
    </main>
  );
}