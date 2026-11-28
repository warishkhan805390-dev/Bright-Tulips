import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, X } from 'lucide-react';
import { LEARNING_LEVELS, type LearningLevel } from '../data/schoolData';

interface LevelsOfLearningProps {
  onSelectGradeForInquiry: (gradeLabel: string) => void;
}

export function LevelsOfLearning({ onSelectGradeForInquiry }: LevelsOfLearningProps) {
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedLevel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedLevel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLevel]);

  const handleInquireClick = (level: LearningLevel) => {
    onSelectGradeForInquiry(`${level.title} (${level.grades})`);
    setSelectedLevel(null);
    const admissionsEl = document.getElementById('admissions');
    if (admissionsEl) {
      admissionsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="academics" className="bg-[#F7F9FB] py-14 sm:py-20 border-y border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E2A47] [text-wrap:balance]">
            Levels Of Learning
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Structured academic pathways tailored to every stage of a student&apos;s intellectual and personal growth.
          </p>
        </div>

        {/* Responsive 3-Column Division Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {LEARNING_LEVELS.map((level) => {
            const hasError = failedImages[level.id];
            return (
              <article
                key={level.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!hasError ? (
                    <img
                      src={level.image}
                      alt={level.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [level.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                      <BookOpen className="h-10 w-10 text-slate-400" aria-hidden="true" />
                      <span className="mt-2 text-sm font-medium text-slate-600">
                        {level.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{level.grades}</span>
                    <span aria-hidden="true">·</span>
                    <span>{level.ageRange}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0E2A47]">
                    {level.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {level.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedLevel(level)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0E2A47] hover:text-amber-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
                    >
                      <span>View Curriculum Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Division Curriculum Modal */}
      {selectedLevel && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-modal-title"
          onClick={() => setSelectedLevel(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {selectedLevel.grades} · {selectedLevel.ageRange}
                </p>
                <h3
                  id="level-modal-title"
                  className="font-display text-xl font-bold text-[#0E2A47]"
                >
                  {selectedLevel.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLevel(null)}
                aria-label="Close curriculum details"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {selectedLevel.approach}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0E2A47]">
                    Core Subjects
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedLevel.subjects.map((subject) => (
                      <li
                        key={subject}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0E2A47]">
                    Co-Curricular Enrichment
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedLevel.enrichment.map((club) => (
                      <li
                        key={club}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>{club}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-700">
                <span className="font-semibold text-[#0E2A47]">Class Structure: </span>
                {selectedLevel.classSize}
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedLevel(null)}
                  className="min-h-[44px] rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleInquireClick(selectedLevel)}
                  className="min-h-[44px] rounded-lg bg-[#0E2A47] px-5 py-2 text-sm font-semibold text-white hover:bg-[#163B63] transition-colors"
                >
                  Inquire for {selectedLevel.title}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
