import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#f5f3ed' }}>
      {/* Logo and Tagline - Top Left */}
      <div className="absolute top-8 left-8 z-10">
        <div className="relative w-64 h-24">
          <Image
            src="/images/yeyelogo.svg"
            alt="Yé-Yé Logo"
            fill
            className="object-contain"
          />
        </div>
        <p className="font-inter text-center -mt-2" style={{ fontSize: '18px', color: '#afada0' }}>
          designer and visual artist
        </p>
      </div>

      {/* Navigation Items - Scattered around the page */}
      <a 
        href="/shop" 
        className="absolute top-1/4 left-1/2 transform -translate-x-1/2 font-inter nav-button shop"
        style={{ fontSize: '80px', fontWeight: '500' }}
      >
        shop
      </a>
      
      <a 
        href="/contact" 
        className="absolute top-1/3 right-1/4 font-inter nav-button"
        style={{ fontSize: '80px', fontWeight: '500' }}
      >
        contact
      </a>
      
      <a 
        href="/design" 
        className="absolute top-1/2 left-1/4 font-inter nav-button"
        style={{ fontSize: '80px', fontWeight: '500' }}
      >
        design
      </a>
      
      <a 
        href="/art" 
        className="absolute bottom-1/3 left-1/6 font-inter nav-button"
        style={{ fontSize: '80px', fontWeight: '500' }}
      >
        art
      </a>

      {/* Eye Graphic - Right Side */}
      <div className="absolute top-0 right-0 w-1/2 h-full">
        <div className="relative w-full h-full">
          <Image
            src="/images/yeyeolho.svg"
            alt="Eye Graphic"
            fill
            className="object-contain"
            style={{ objectPosition: 'right center' }}
          />
        </div>
      </div>
    </div>
  );
}
