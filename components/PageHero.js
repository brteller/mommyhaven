import Link from 'next/link';

// Reusable page hero. Pass an image for a photo hero, or omit for a compact banner.
export default function PageHero({ eyebrow, title, subtitle, image, primaryCta, secondaryCta, align = 'left' }) {
  const centered = align === 'center';
  return (
    <section className="relative overflow-hidden bg-plum text-white">
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-plum-deep via-plum-deep/85 to-plum/40" />
        </>
      )}
      {!image && <div className="absolute inset-0 bg-gradient-to-br from-plum-deep to-plum" />}

      <div className={`container-mh relative px-5 md:px-8 ${image ? 'py-24 md:py-32' : 'py-16 md:py-20'}`}>
        <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
          {eyebrow && <span className="inline-block text-sm font-semibold uppercase tracking-[0.18em] text-pink-soft">{eyebrow}</span>}
          <h1 className="mt-3 font-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08]">
            {title}
          </h1>
          {subtitle && <p className="mt-5 text-lg md:text-xl text-white/85 leading-relaxed">{subtitle}</p>}
          {(primaryCta || secondaryCta) && (
            <div className={`mt-8 flex flex-wrap gap-4 ${centered ? 'justify-center' : ''}`}>
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-pink">{primaryCta.label}</Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 font-semibold text-white transition-all hover:bg-white hover:text-plum"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
