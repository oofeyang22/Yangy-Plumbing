import React from 'react'
import Image from 'next/image'
import { ScaleIn, FadeIn, StaggerContainer } from "@/components/AnimatedSection";

interface valItem {
  title: string;
  text: string;
  image: string;
}

const values: valItem[] = [
  { title: '24/7 Emergency Response', image: '/clock.png', text:'Do not let a plumbing emergency ruin your day. Our team is on call around the clock to provide fast, reliable solutions whenever disaster strikes.' },
  { title: 'Real-time Updates', image: '/updated.png', text:'Stay informed with real-time status updates and precise arrival times for your plumber.' },
  { title: 'Free estimates', image: '/budgeting.png', text:'Know your costs and the plan of action from the beginning—total transparency from start to finish."' },
  { title: 'Trusted by 100 customers', image: '/star.png', text:'Loyal customers keep coming back due to the professionalism displayed.' }
];
const Values = () => {
  return (
    <StaggerContainer>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4  px-4 md:px-16 relative bottom-20'>
        {values.map((value) => (
            <div className='mb-2 mr-0 md:mr-2' key={value.title}>
                <div className='mb-4'>
                    <Image src={value.image} alt={value.title} width={64} height={64} className='mx-auto md:mx-0'/>
                </div>
                <p className='mb-4'>{value.title}</p>
                <p>{value.text}</p>
            </div>

        ))}
    </div>
    </StaggerContainer>
  )
}

export default Values