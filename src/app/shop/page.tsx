'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Shop() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--background)' }}>
      {/* Header */}
      <div className="w-full px-4 py-4 flex justify-between items-center" style={{ backgroundColor: 'var(--background)' }}>
        {/* Logo */}
        <div className="relative w-40 h-16">
          <Image
            src="/images/yeyelogo.svg"
            alt="Yé-Yé Logo"
            fill
            className="object-contain"
          />
        </div>

        {/* Navigation */}
        <div className="flex space-x-8">
          <Link 
            href="/design" 
            className="font-inter text-3xl font-medium nav-button"
          >
            design
          </Link>
          <Link 
            href="/art" 
            className="font-inter text-3xl font-medium nav-button"
          >
            art
          </Link>
          <Link 
            href="/shop" 
            className="font-inter text-3xl font-medium"
            style={{ color: '#3DC4A7' }}
          >
            shop
          </Link>
          <Link 
            href="/contact" 
            className="font-inter text-3xl font-medium nav-button"
          >
            contact
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-screen px-8 py-8">
        {/* Left Column - Placeholder */}
        <div className="w-2/5 pr-4">
          <div className="w-full h-full bg-gray-300 rounded-lg"></div>
        </div>

        {/* Right Column - Content */}
        <div className="w-3/5 pl-4 flex flex-col justify-center">
          {/* Shop Content */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold font-inter mb-4" style={{ color: '#73168C' }}>
              Shop
            </h1>
            <p className="text-base text-gray-800 font-inter leading-relaxed max-w-md">
              Coming soon! This is where you&apos;ll be able to purchase design services, prints, and digital products.
            </p>
          </div>

          {/* Contact Button */}
          <div className="mb-6">
            <Link 
              href="/contact"
              className="inline-block px-6 py-3 rounded-lg text-white font-bold font-inter text-sm"
              style={{ backgroundColor: '#73168C' }}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Eye Graphic Container - Bottom Right (Smaller) */}
      <div className="absolute bottom-4 right-4 w-32 h-32">
        <Image
          src="/images/yeyeolho.svg"
          alt="Eye Graphic"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}