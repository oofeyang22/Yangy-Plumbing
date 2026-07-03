import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ScaleIn, FadeIn } from "@/components/AnimatedSection";
const Hero = () => {
  return (
    <div>
        <FadeIn>
    <div>
        <div className="relative w-full h-[45vh] md:h-[60vh]">
            <Image src="/plumb.png" alt="plumb" fill className="object-cover" priority/>
        </div>
        <div className='relative text-center bottom-65 md:bottom-80'>
            <p className='font-extrabold text-2xl md:text-5xl break-normal text-white mb-4'> Plumbing Expert For your Home 
                - Fast, <br/> Reliable, Trusted</p>
            <p className='text-white text-[12px] md:text-3xl mb-5 md:mb-10 font-light'>A plumber offering fast emergency services, <br/>with 20 years of top-notch services to customers</p>
            <div>
                <Link href='/contact' className='bg-black text-white w-50 h-15 p-2 rounded-4xl border-b-2 border-r-2'>GET IN CONTACT</Link>
            </div>
        </div>

    </div>
    </FadeIn>
    </div>
  )
}

export default Hero