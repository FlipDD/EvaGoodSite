import Image from 'next/image';
import { useLocale } from '@/lib/locale';
import { ScrollReveal } from '@/components/ScrollReveal';

export function ContactSection() {
  const { locale } = useLocale();
  return (
    <section
      id="contact"
      className="contact-section relative z-10 flex h-[calc(100dvh_-_var(--site-header-height))] min-h-[calc(100dvh_-_var(--site-header-height))] snap-start flex-col overflow-y-auto pl-4 pr-4 pt-12 pb-0 [-webkit-overflow-scrolling:touch] md:snap-always md:flex-row md:items-center md:py-8 md:pl-4 md:pr-4 md:pb-8 md:overflow-visible lg:pl-56 lg:pr-56"
      style={{
        backgroundColor: '#f4f6da',
        backgroundImage:
          'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(180, 237, 128, 0.9) 0%, rgba(180, 237, 128, 0) 100%), radial-gradient(ellipse 58% 78% at 0% 4%, rgba(226, 181, 224, 0.8) 0%, rgba(226, 181, 224, 0) 100%), radial-gradient(ellipse 67% 60% at 90% 100%, rgba(144, 225, 202, 0.76) 0%, rgba(144, 225, 202, 0) 100%)',
      }}
    >
      <ScrollReveal className="mx-auto flex w-full flex-col items-center gap-6 sm:gap-8 lg:max-w-[1100px] lg:flex-row lg:items-stretch">
        <div className="order-2 w-full lg:order-1 lg:flex lg:w-1/3 lg:items-center">
          <div className="relative mx-auto aspect-[15/14] w-full max-w-none overflow-hidden rounded-lg md:aspect-[680/760] md:max-w-[29.75dvh] lg:mx-0 lg:w-[21.5vw] lg:max-w-none">
            <Image
              src="/images/contact/fotoCV.png"
              alt="Eva, also known as Y&#xE9;-Y&#xE9;"
              fill
              sizes="(min-width: 1024px) 21.5vw, (min-width: 768px) 29.75dvh, 100vw"
              className="object-cover object-top md:object-center"
              priority
            />
          </div>
        </div>

        <div className="order-1 flex w-full flex-col justify-between md:max-w-[600px] lg:order-2 lg:w-2/3 lg:max-w-none">
          <div className="mb-5 lg:max-w-[650px]">
            <Image
              src={locale === 'pt' ? '/images/contact/Alo\u0302_Icon.svg' : '/images/contact/Hiya_Icon.svg'}
              alt={locale === 'pt' ? 'Alô' : 'Hiya'}
              width={86}
              height={83}
              className="mb-2 h-auto w-[3.825rem]"
            />
            <div className="w-full space-y-3 text-base text-gray-800 font-inter leading-[1.35] lg:text-[1.0625rem]">
              {locale === 'pt' ? (
                <>
                  <p>Sou a Eva, tamb&eacute;m conhecida como Y&eacute;-Y&eacute;. Designer gr&aacute;fica e artista independente.</p>
                  <p>
                    Amo cores e ilustra&ccedil;&atilde;o. Tenho milhares de ideias por dia e o meu trabalho &eacute; a forma de lhes dar corpo. Gosto de explorar est&eacute;ticas diferentes, &agrave; procura de novos caminhos. Depois de passar por ag&ecirc;ncia, trabalho como freelancer desde 2024.
                  </p>
                </>
              ) : (
                <>
                  <p>I&apos;m Eva, also known as Y&eacute;-Y&eacute;. A graphic designer and independent artist.</p>
                  <p>
                    I love colour and illustration. I have thousands of ideas every day, and my work is how I bring them to life. I enjoy exploring different aesthetics in search of new directions. After working at an agency, I&apos;ve been freelancing since 2024.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <a
              href="mailto:yeyeohnoye@gmail.com"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Image src="/images/icons/Email_Icon.svg" alt="" width={17} height={17} className="h-[17px] w-[17px] shrink-0 object-contain" />
              <span className="text-base font-inter" style={{ color: '#73168C' }}>
                yeyeohnoye@gmail.com
              </span>
            </a>
            <a
              href="https://www.instagram.com/yeye.ohno/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Y&#xE9;-Y&#xE9; on Instagram"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Image src="/images/icons/Instagram_Icon.svg" alt="" width={17} height={17} className="h-[17px] w-[17px] shrink-0 object-contain" />
              <span className="text-base font-inter" style={{ color: '#73168C' }}>
                yeye.ohno
              </span>
            </a>
          </div>
        </div>
      </ScrollReveal>

      <div className="contact-eye absolute bottom-16 right-8 hidden h-48 w-[19.2rem] pointer-events-none md:block">
        <Image
          src="/images/yeyeolho.svg"
          alt=""
          fill
          loading="lazy"
          className="object-contain [mix-blend-mode:exclusion]"
          aria-hidden
        />
      </div>

      <footer className="relative z-10 -mx-4 mt-auto flex w-[calc(100%+2rem)] shrink-0 items-center justify-center bg-[#DDA2EC] px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-center md:absolute md:bottom-0 md:left-0 md:mx-0 md:w-full md:py-2">
        <p className="font-manrope whitespace-nowrap text-xs leading-tight text-white">
          &copy; 2026 Y&eacute;-Y&eacute;. All rights reserved
        </p>
      </footer>
    </section>
  );
}
