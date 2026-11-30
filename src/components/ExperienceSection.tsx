import { Check } from 'lucide-react';
import { IMAGES } from '../data/images';
import { COPY, type Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const t = COPY[lang];
  const cardImages = [IMAGES.botanicalOasis, IMAGES.twilightNights, IMAGES.culinaryArtistry];
  const tagStyles = [
    'bg-primary/85 text-white',
    'bg-secondary text-white',
    'bg-[#432b00] text-[#ffddb1]',
  ];

  return (
    <section id="experience" className="scroll-mt-20 w-full py-16 lg:py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-secondary">{t.experience.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] lg:leading-[50px] font-semibold text-primary mt-1">
              {t.experience.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#424843] max-w-md">{t.experience.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {t.experience.cards.map((card, index) => (
            <article
              key={card.id}
              className="card bg-base-200 border border-base-300/70 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              <figure className="relative h-64 sm:h-72 w-full overflow-hidden">
                <SafeImage
                  asset={cardImages[index]}
                  lang={lang}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className={`absolute top-4 start-4 px-3 py-1 rounded-lg text-xs font-semibold backdrop-blur-md ${tagStyles[index]}`}
                >
                  {card.tag}
                </span>
              </figure>

              <div className="card-body p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-primary mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-6 text-[#424843]">{card.description}</p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-base-300/70 text-xs sm:text-sm text-[#424843]">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
