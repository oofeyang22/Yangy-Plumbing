import React from 'react'
import Image from "next/image";
import { FadeIn, StaggerContainer } from '@/components/AnimatedSection';

function about() {
  return (
    <main className='px-8 md:px-16 mb-10'>
        <FadeIn>
        <section className='mb-4'>
            <div className="relative w-80 h-90 md:w-180 md:h-120 lg:w-300 flex justify-center items-center">
                <Image
                src="/fix.jpeg"
                alt="fix"
                fill
                className="object-cover rounded-xl"
                />
            </div>
        </section>
        </FadeIn>
        <FadeIn>
        <section>
            <p className='mb-2 text-3xl font-black'>About Us</p>
            <p className='md:max-w-180 lg:max-w-250 mb-4'>Meet Yangy: Owner, Operator, and Master Plumber</p>
            <p className='mb-4'>Born and raised right here in Star County, Yangy&rsquo;s roots run deep in the community he serves. His journey into the trade began as a teenager, spending his summer breaks apprenticing with a local plumber.
             Though he later spent nearly a decade in the design industry—managing an AutoCAD drafting team as a lead designer—his true passion for hands-on, impactful work eventually called him back to his roots.</p>
            <p className='mb-4'>After gaining invaluable experience across several regional plumbing companies, Yangy earned both his Master Plumbing and Master Gas Licenses.
                 In 2026, he turned his long-held dream into a reality by launching Yangy Plumbing.</p>
            <p className='mb-8'>Built on the core values of honesty, reliability, and top-tier quality, Yangy Plumbing treats every home and commercial property with the exact same care and respect Yangy would show his own.</p>
        </section>
        </FadeIn>
        <FadeIn>
        <section className="bg-green-500 relative w-full max-w-300 mx-auto px-4 py-8 flex flex-col md:flex-row justify-center items-center gap-6 rounded-xl mb-6">
            <div className="relative w-full h-48 md:w-1/3 md:h-64 rounded-lg overflow-hidden">
            <Image
            src="/rotate.jpeg"
            alt="rotate"
            fill
            className="object-cover"
            />
        </div>
        <div className="relative w-full h-48 md:w-1/3 md:h-64 rounded-lg overflow-hidden">
        <Image
        src="/pipe.jpeg"
        alt="pipe"
        fill
        className="object-cover"
        />
        </div>
        <div className="relative w-full h-48 md:w-1/3 md:h-64 rounded-lg overflow-hidden">
        <Image
        src="/tap.jpeg"
          alt="tap"
        fill
        className="object-cover"
        />
        </div>
        </section>
        </FadeIn>
        <StaggerContainer>
        <section>
            <p className='mb-2 text-3xl font-black'>Proudly Serving Star County and surrounding areas</p>
            <p>Founded by Master Plumber Yangy, Yangy Plumbing is Star County&rsquo;s trusted choice for premium plumbing and gas solutions. As a locally owned and operated business, we treat every home with the utmost care and precision.
                 Whether you need a quick minor repair or a complex major installation, our team delivers transparent communication, unmatched craftsmanship, and a commitment to keeping your home running smoothly.</p>
        </section>
        </StaggerContainer>

    </main>
  )
}

export default about