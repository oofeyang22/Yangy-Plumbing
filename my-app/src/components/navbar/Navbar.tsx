"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from "next/navigation"
import styles from './navbar.module.css';
import { AiFillAmazonCircle } from "react-icons/ai";
import Image from 'next/image';


interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];



const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const pathName = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/"><Image src="/logo.jpeg" alt="logo" width={100} height={100}/></Link>
      </div>
      <div className={styles.desktopNav}>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`${styles.navLink} ${
              (pathName === item.href && hoveredItem === null) || hoveredItem === item.href
                ? styles.active
                : ''
            }`}
            onMouseEnter={() => setHoveredItem(item.href)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {item.name}
          </Link>
        ))}
        <Link href="/contact" className={styles.navButton}>
          GET A QUOTE
        </Link>
      </div>
      <div className={styles.mobileNavToggle}>
        <button onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>
      {isMenuOpen && (
        <div className={styles.mobileNav}>
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`${styles.mobileNavLink} ${
                pathName === item.href ? styles.active : ''
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link href='/contact' className={`${styles.navButton} ${styles.mobileNavButton}`}>
            GET A QUOTE
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;