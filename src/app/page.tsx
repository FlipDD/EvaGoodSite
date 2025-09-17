import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--background)' }}>
      {/* Logo, Tagline and Navigation - Left side */}
      <div className="absolute left-8 top-8 z-10">
        {/* Logo and Tagline - Top */}
        <div className="mb-8">
          <a href="/" className="block">
            <div className="relative w-76 h-24">
              <Image
                src="/images/yeyelogo.svg"
                alt="Yé-Yé Logo"
                fill
                className="object-contain"
              />
            </div>
          </a>
          <p className="font-inter text-center" style={{ fontSize: '24px', color: '#afada0' }}>
            designer and visual artist
          </p>
        </div>

        {/* Navigation Items */}
        <div className="space-y-0">
          <a 
            href="/contact" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            contact
          </a>
          
          <a 
            href="/shop" 
            className="block font-inter nav-button shop"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            shop
          </a>
          
          <a 
            href="/design" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            design
          </a>
          
          <a 
            href="/art" 
            className="block font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '350'
            }}
          >
            art
          </a>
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
