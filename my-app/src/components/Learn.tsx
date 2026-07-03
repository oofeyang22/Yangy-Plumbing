import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ScaleIn, FadeIn } from "@/components/AnimatedSection";

const Learn = () => {
  return (
<ScaleIn>   
<div className='relative bottom-50 px-4 sm:px-8 md:px-16'>
    <div className="bg-gray-800 rounded-xl flex flex-col md:flex-row gap-4 p-4 md:p-0">
        <div className="flex justify-center md:block">
            <Image src="/splash.png" alt="splash" width={600} height={200} />
        </div>
        <div className='text-white p-6'>
            <p className="mb-4 font-black text-2xl">
                GET A+ Rated Service <br/>
                <span>You Can Count On.</span>
            </p>
            <p className="max-w-[38ch] sm:max-w-[45ch] md:max-w-[55ch] leading-relaxed text-sm sm:text-base">
                Plumbing issues are stressful, but getting them fixed shouldn&apos;t be. 
                You need a team that understands the urgency of an emergency and 
                delivers reliable, lasting results. At My Maricopa Plumber, we&apos;ve spent 
                16 years earning our A+ BBB accreditation by treating your home with 
                the care it deserves. With our real-time text updates, you&apos;ll never 
                be left wondering about your technician&apos;s status. From middle-of-the-night 
                emergencies to routine maintenance.
            </p>
            <Link href="/about" className="inline-block mt-4 bg-black p-2 text-white rounded-xl">Learn More</Link>
        </div>
    </div>
</div>
</ScaleIn> 
  )
}

export default Learn