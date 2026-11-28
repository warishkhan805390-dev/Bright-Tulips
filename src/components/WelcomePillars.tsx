import { BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { CORE_PILLARS, SCHOOL_METRICS, type PillarItem } from '../data/schoolData';

function renderPillarIcon(icon: PillarItem['icon']) {
  switch (icon) {
    case 'sports':
      return <Trophy className="h-6 w-6 text-[#0E2A47]" aria-hidden="true" />;
    case 'education':
      return <GraduationCap className="h-6 w-6 text-[#0E2A47]" aria-hidden="true" />;
    case 'activities':
      return <BookOpen className="h-6 w-6 text-[#0E2A47]" aria-hidden="true" />;
  }
}

export function WelcomePillars() {
  return (
    <section id="about" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Welcome Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0E2A47] [text-wrap:balance]">
            Welcome to Bright Tulips School
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
            At Bright Tulips International School, we cultivate confident learners through
            rigorous academics, dedicated faculty mentorship, and balanced co-curricular growth.
            Our sunlit campus welcomes families from diverse cultures into a safe, structured,
            and inspiring educational community.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col items-center text-center px-2 sm:px-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-slate-50 shadow-xs">
                {renderPillarIcon(pillar.icon)}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0E2A47]">
                {pillar.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Key School Facts Strip */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8 text-center">
            {SCHOOL_METRICS.map((metric) => (
              <div key={metric.label} className="px-2">
                <dt className="text-xs sm:text-sm font-medium text-slate-500">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E2A47] tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
