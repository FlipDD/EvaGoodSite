import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#eeede4' }}>
      {/* Logo and Tagline - Top Left */}
      <div className="absolute top-8 left-8 z-10">
        <Image
          src="/images/yeyelogo.svg"
          alt="Yé-Yé Logo"
          width={112}
          height={381}
          className="mb-2"
        />
        <p className="text-gray-600 font-inter" style={{ fontSize: '30px' }}>designer and visual artist</p>
      </div>

      {/* Eye Graphic - Bottom Right */}
      <div className="absolute bottom-0 right-0">
        <div className="relative">
          <Image
            src="/images/yeyeolho.svg"
            alt="Eye Graphic"
            width={750}
            height={406}
            className="z-10"
          />
          
          {/* Navigation Buttons in semi-circle around the eye */}
          <a 
            href="/shop" 
            className="absolute -top-16 -left-12 font-inter nav-button"
            style={{ color: '#3dc4a7', fontSize: '80px' }}
          >
            shop
          </a>
          
          <a 
            href="/contact" 
            className="absolute -top-8 -right-20 font-inter nav-button"
            style={{ fontSize: '80px' }}
          >
            contact
          </a>
          
          <a 
            href="/design" 
            className="absolute -left-28 top-4 font-inter nav-button"
            style={{ fontSize: '80px' }}
          >
            design
          </a>
          
          <a 
            href="/art" 
            className="absolute -left-36 top-16 font-inter nav-button"
            style={{ fontSize: '80px' }}
          >
            art
          </a>
        </div>
      </div>
    </div>
  );
}
