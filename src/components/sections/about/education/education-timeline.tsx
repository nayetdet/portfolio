import type { ReactElement } from 'react';
import { Building2, CalendarDays, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Timeline, type TimelineItem } from '@/components/common/timeline';
import { usePortfolio } from '@/hooks/use-portfolio';
import type { Education } from '@/types/portfolio/about/education';
import { formatDate } from '@/utils/date';

export const EducationTimeline = (): ReactElement => {
  const { t } = useTranslation();
  const entries: Education[] = usePortfolio('about').education;

  return (
    <div className="mb-[clamp(3.5rem,5vw,5rem)]">
      <h3 className="mb-9 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-[#191919] dark:text-white">
        {t('about.education')}
      </h3>
      <Timeline
        extendLastLine
        items={entries.map((entry): TimelineItem => {
          const endDate = entry.endDate ?? t('experience.present');

          return {
            key: String(entry.startDate),
            startDate: entry.startDate,
            endDate: entry.endDate,
            content: (
              <div>
                <time className="mb-3 grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 text-[clamp(1rem,1.05vw,1.125rem)]/[1.5] font-medium tracking-[-0.01em] text-[#6b6b6b] dark:text-gray-400">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-4.5 justify-self-center text-[#6b6b6b] dark:text-gray-400"
                  />
                  <span>
                    {formatDate(entry.startDate)} –{' '}
                    {entry.endDate ? formatDate(entry.endDate) : endDate}
                  </span>
                </time>
                <h4 className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-[#191919] dark:text-white">
                  <Building2
                    aria-hidden="true"
                    className="size-5 justify-self-center text-[#191919] dark:text-white"
                  />
                  <span>{entry.institution}</span>
                </h4>
                <p className="mt-3 grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 text-[clamp(1.0625rem,1.15vw,1.1875rem)]/[1.6] font-normal tracking-[-0.015em] text-[#525252] dark:text-gray-300">
                  <GraduationCap
                    aria-hidden="true"
                    className="size-5 justify-self-center text-[#525252] dark:text-gray-300"
                  />
                  <span>{entry.degree}</span>
                </p>
              </div>
            ),
          };
        })}
      />
    </div>
  );
};

export default EducationTimeline;
