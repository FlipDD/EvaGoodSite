import Image from 'next/image';

export function HomeSection() {
  return (
    <section
      id="home"
      className="relative h-full min-h-full snap-start snap-always"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="absolute bottom-0 right-0 w-[70%] h-[70%]">
        <div className="relative w-full h-full">
          <Image
            src="/images/yeyeolho.svg"
            alt="Eye Graphic"
            fill
            className="object-contain"
            style={{ objectPosition: 'right bottom' }}
            priority
          />
        </div>
      </div>
    </section>
  );
}
