import Image from 'next/image';
import { useLocale } from '@/lib/locale';

export function ContactSection() {
  const { locale } = useLocale();
  return (
    <section
      id="contact"
      className="relative z-10 min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always flex items-center border-t border-[#d8d6ca] pl-4 pr-4 py-8 pb-24 md:h-[calc(100dvh_-_var(--site-header-height))] md:pl-56 md:pr-8 md:pb-8"
      style={{
        backgroundColor: '#f4f6da',
        backgroundImage:
          'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(180, 237, 128, 0.9) 0%, rgba(180, 237, 128, 0) 100%), radial-gradient(ellipse 58% 78% at 0% 4%, rgba(226, 181, 224, 0.8) 0%, rgba(226, 181, 224, 0) 100%), radial-gradient(ellipse 67% 60% at 90% 100%, rgba(144, 225, 202, 0.76) 0%, rgba(144, 225, 202, 0) 100%)',
      }}
    >
      <div className="flex w-full flex-col items-center gap-6 sm:gap-8 lg:flex-row">
        <div className="w-full lg:w-2/5">
          <div className="mx-auto aspect-square w-full max-w-[35dvh] rounded-lg bg-gray-300 lg:mx-0 lg:aspect-[4/5] lg:max-h-[70dvh] lg:max-w-none" />
        </div>

        <div className="flex w-full flex-col justify-center lg:w-3/5">
          <div className="mb-6">
            <p className="text-base text-gray-800 font-inter leading-relaxed max-w-md">
              {locale === 'pt'
                ? 'Designer e artista visual. Para projetos, colaborações ou outras questões, entre em contacto.'
                : 'Designer and visual artist. For projects, collaborations or any other enquiries, get in touch.'}
            </p>
          </div>

          <div className="mb-6">
            <button
              type="button"
              className="px-6 py-3 rounded-lg text-white font-bold font-inter text-sm"
              style={{ backgroundColor: '#73168C' }}
            >
              CV
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
              </div>
              <span className="text-base font-inter" style={{ color: '#73168C' }}>
                yeye.ohno
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <svg
                className="w-5 h-5 shrink-0"
                style={{ color: '#73168C' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <a
                href="mailto:yeyeohnoye@gmail.com"
                className="text-base font-inter hover:opacity-80"
                style={{ color: '#73168C' }}
              >
                yeyeohnoye@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 w-32 h-32 pointer-events-none">
        <Image
          src="/images/yeyeolho.svg"
          alt=""
          fill
          className="object-contain"
          aria-hidden
        />
      </div>
    </section>
  );
}
