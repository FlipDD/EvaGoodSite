import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--background)' }}>
      {/* Logo, Tagline and Navigation - Left side */}
      <div className="absolute left-8 top-8 z-10">
        {/* Logo and Tagline - Top */}
        <div className="mb-8">
          <div className="relative w-76 h-24">
            <Image
              src="/images/yeyelogo.svg"
              alt="Yé-Yé Logo"
              fill
              className="object-contain"
            />
          </div>
          <p className="font-inter text-center" style={{ fontSize: '24px', color: '#afada0' }}>
            designer and visual artist
          </p>
        </div>

        {/* Navigation Items */}
        <div className="space-y-0">
          <Link 
            href="/contact" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            contact
          </Link>
          
          <Link 
            href="/shop" 
            className="block font-inter nav-button shop"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            shop
          </Link>
          
          <Link 
            href="/design" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            design
          </Link>
          
          <Link 
            href="/art" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            art
          </Link>
        </div>
      </div>

      {/* Eye Graphic Container - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-5/7 h-5/7">
        <div className="relative w-full h-full right-8 bottom-8">
          <Image
            src="/images/yeyeolho.svg"
            alt="Eye Graphic"
            fill
            className="object-contain"
            style={{ objectPosition: 'right bottom' }}
          />
        </div>
      </div>
    </div>
  );
}
