import Image from 'next/image';
import Link from 'next/link';

export default function Contact() {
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
            className="font-inter text-3xl font-medium nav-button"
          >
            shop
          </Link>
          <Link 
            href="/contact" 
            className="font-inter text-3xl font-medium"
            style={{ color: '#3DC4A7' }}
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
          {/* Lorem Ipsum Text */}
          <div className="mb-6">
            <p className="text-base text-gray-800 font-inter leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* CV Button */}
          <div className="mb-6">
            <button 
              className="px-6 py-3 rounded-lg text-white font-bold font-inter text-sm"
              style={{ backgroundColor: '#73168C' }}
            >
              CV
            </button>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
              </div>
              <span className="text-base font-inter" style={{ color: '#73168C' }}>
                yeye.ohno
              </span>
            </div>
            
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5" style={{ color: '#73168C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-base font-inter" style={{ color: '#73168C' }}>
                yeyeohnoye@gmail.com
              </span>
            </div>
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

