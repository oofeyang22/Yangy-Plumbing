import React from 'react'
import Image from 'next/image';
import { FadeIn, ScaleIn } from '@/components/AnimatedSection';
const Services = () => {
  return (
    <main className='px-8 md:px-16 mb-10'>
        <ScaleIn>
        <p className='text-center mb-6 font-black text-3xl'>Our Plumbing Services</p>
        <p className='mb-6'>Welcome to Yangy Plumbing. We believe that quality plumbing shouldn&rsquo;t come with a premium price tag or a long wait time.

            We handle everything from minor repairs to complex system diagnostics. When you call us, you aren&rsquo;t just getting a contractor—you&rsquo;re getting a partner dedicated to resolving your plumbing issues quickly, cleanly, and correctly. Yangy Plumbing helps with:
        </p></ScaleIn>
        <FadeIn>
        <section className='flex flex-col md:flex-row gap-8 mb-9'>
            <div className="relative w-full h-48 md:w-700 md:h-64 overflow-hidden">
                <Image src="/sewer.png" alt="sewer" fill
            className="object-cover"/>
            </div>
            <div>
                <p className='font-black text-2xl mb-4'>Sewer Camera Inspection Services</p>
                <p>Tired of guesswork? We use high-resolution, waterproof cameras to provide an in-depth, non-invasive look at the condition of your sewer and drain lines. By diagnosing issues with pinpoint accuracy, we save you the time, stress, and expense of unnecessary digging.

                Our inspection services help you pinpoint Blockages by locating the exact position and depth of clogs caused by roots, grease, or debris.

                We can identify damage by detecting cracks, leaks, corrosion, or pipe collapses before they become emergencies.

                We also assess system health by understanding the long-term condition of your pipes to prevent future failures.</p>
            </div>
        </section>
        </FadeIn>
        <FadeIn>
        <section className='flex flex-col md:flex-row gap-8 mb-9'>
            <div>
                <p className='font-black text-2xl mb-4'>Trench-less Sewer repair</p>
                <p>Don&rsquo;t let a damaged sewer line destroy your landscaping. Our advanced trenchless lining technology creates a "pipe-within-a-pipe," sealing leaks, blocking root intrusion, and reinforcing your sewer system—all without the need for excavation. We restore your pipes to like-new condition in just a few hours.

                    There is zero destruction, as there is no digging, no mess, and no damage to your yard. It's a durable, high-quality fix built to last for decades.</p>
            </div>
            <div className="relative w-full h-48 md:w-700 md:h-64 overflow-hidden">
                <Image src="/repair.jpeg" alt="repair" fill className='object-cover'/>
            </div>
        </section>
        </FadeIn>
        <FadeIn>
        <section className='flex flex-col md:flex-row gap-8 mb-9'>
            <div className="relative w-full h-48 md:w-700 md:h-64 overflow-hidden">
                <Image src="/Slab.jpeg" alt="sewer" fill className='object-cover'/> 
            </div>
            <div>
                <p className='font-black text-2xl mb-4'>Slab Leak Detection</p>
                <p>Are your floors unexpectedly warm? Is your water heater running constantly, or has the city alerted you to high water usage? You may have a hidden slab leak. These leaks can cause major structural damage if left untreated, but finding them doesn't have to mean destroying your home.

                At Yangy Plumbing, we use advanced acoustic and electronic line-locating technology to pinpoint the exact source of a leak behind your walls or under your floors.</p>
            </div>
        </section>
        </FadeIn>
        <FadeIn>
        <section className='flex flex-col md:flex-row gap-8 mb-9'>
            <div>
                <p className='font-black text-2xl mb-4'>Clogged Drains</p>
                <p>Dealing with a clogged drain is more than just an inconvenience—it&rsquo;s a disruption to your daily life. At Yangy Plumbing, we provide expert, fast-acting drain cleaning services designed to get your home or business back to normal without breaking the bank.

                Whether it&rsquo;s a minor kitchen sink clog or a complex main sewer line blockage, we treat every job with the same high level of care and efficiency. We believe you shouldn&rsquo;t have to pay premium "big-company" prices for reliable, professional plumbing.</p>
            </div>
            <div className="relative w-full h-48 md:w-700 md:h-64 overflow-hidden">
                <Image src="/clogged.png" alt="sewer" fill className='object-cover'/>  
            </div>
        </section>
        </FadeIn>

    </main>
  )
}

export default Services;