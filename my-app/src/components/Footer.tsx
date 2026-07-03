import Link from 'next/link'
import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import Image from 'next/image';
const Footer = () => {
  return (
    <div className='bg-black text-white  grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-1 py-2 px-2 md:py-2 md:px-12'>
          <Link href="/"><Image src="/logo.jpeg" alt="logo" width={100} height={100} className='rounded-[200px]'/></Link>

          <p className='text-2xl md:text-4xl'>+1 202 555 0123</p>
        
        
        <div className=''>
                <p className='font-bold text-xl'>Quick Links</p>
                <p className='text-[16px]'><Link href="/">Home</Link></p>
                <p><Link href="/about">About</Link></p>
                <p><Link href="/services">Services</Link></p>
                <p><Link href="/testimonials">Testimonials</Link></p>
                <p><Link href="/contact">Contact Us</Link></p>
        </div>
        <div className='flex gap-4'>
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaFacebook /></a></p>
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaInstagram /></a></p>
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaXTwitter /></a></p>
        </div>
        <div className='ml-25 md:ml-130 w-40 md:w-50 mt-5 text-white text-center font-bold text-2xl'>
          Created By <a href="https://github.com/oofeyang22" target="_blank" rel="noreferrer"><br/><span className='text-xl'>OofeYang</span></a>
        </div>

        
     </div>   

  )
}

export default Footer