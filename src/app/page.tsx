import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#f5f3ed' }}>
      {/* Logo and Tagline - Top Left */}
      <div className="absolute top-8 left-8 z-8">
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

      {/* Eye Graphic Container - Bottom Right with anchored buttons */}
      <div className="absolute bottom-0 right-0 w-5/7 h-5/7">
        <div className="relative w-full h-full right-8 bottom-8">
          <Image
            src="/images/yeyeolho.svg"
            alt="Eye Graphic"
            fill
            className="object-contain"
            style={{ objectPosition: 'right bottom' }}
          />
          
          {/* Navigation Items - Anchored to the eye */}
          <a 
            href="/shop" 
            className="absolute font-inter nav-button shop"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '500',
              top: '25%',
              left: '45%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            shop
          </a>
          
          <a 
            href="/contact" 
            className="absolute font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '500',
              top: '15%',
              right: '5%'
            }}
          >
            contact
          </a>
          
          <a 
            href="/design" 
            className="absolute font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '500',
              top: '50%',
              left: '0%',
              transform: 'translateY(-50%)'
            }}
          >
            design
          </a>
          
          <a 
            href="/art" 
            className="absolute font-inter nav-button"
            style={{ 
              fontSize: 'clamp(40px, 8vw, 80px)', 
              fontWeight: '500',
              bottom: '25%',
              left: '8%'
            }}
          >
            art
          </a>
        </div>
      </div>
    </div>
  );
}
