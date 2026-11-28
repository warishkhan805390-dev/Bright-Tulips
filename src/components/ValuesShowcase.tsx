import { useState } from 'react';
import { Award, Flag, Globe2, HandHeart, Users } from 'lucide-react';
import { VALUE_TILES, type ValueTile } from '../data/schoolData';

function renderTileArtwork(theme: ValueTile['theme']) {
  switch (theme) {
    case 'globe':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B2239] via-[#0E3A5D] to-[#0F766E] text-white">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#38BDF8,transparent_60%)]" />
          <Globe2 className="h-14 w-14 text-sky-200" strokeWidth={1.5} aria-hidden="true" />
        </div>
      );
    case 'care':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FAF5EE] to-[#EDE4D3] text-[#0E2A47]">
          <HandHeart className="h-14 w-14 text-amber-700" strokeWidth={1.5} aria-hidden="true" />
        </div>
      );
    case 'heritage':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F97316] via-[#FFFFFF] to-[#15803D] p-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-sm">
            <Flag className="h-8 w-8 text-[#0E2A47]" strokeWidth={1.75} aria-hidden="true" />
          </div>
        </div>
      );
    case 'excellence':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] text-amber-900">
          <Award className="h-14 w-14 text-amber-700" strokeWidth={1.5} aria-hidden="true" />
        </div>
      );
    case 'community':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1] text-teal-800">
          <Users className="h-14 w-14 text-teal-700" strokeWidth={1.5} aria-hidden="true" />
        </div>
      );
  }
}

export function ValuesShowcase() {
  const [selectedId, setSelectedId] = useState<string>(VALUE_TILES[0].id);
  const activeTile = VALUE_TILES.find((tile) => tile.id === selectedId) ?? VALUE_TILES[0];

  return (
    <section id="values" className="bg-[#F7F9FB] py-14 sm:py-20 border-t border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E2A47] [text-wrap:balance]">
            Our Guiding Pillars &amp; Community
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Select any value below to see how Bright Tulips brings character education into daily campus life.
          </p>
        </div>

        {/* 5-Tile Responsive Showcase Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {VALUE_TILES.map((tile) => {
            const isSelected = tile.id === selectedId;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setSelectedId(tile.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  isSelected
                    ? 'border-[#0E2A47] bg-white shadow-md ring-1 ring-[#0E2A47]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {renderTileArtwork(tile.theme)}
                </div>
                <div className="p-3 sm:p-3.5">
                  <div className="font-display text-sm font-semibold text-[#0E2A47] truncate">
                    {tile.title}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                    {tile.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Value Detail Panel */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0E2A47]">
              {activeTile.title} — {activeTile.subtitle}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {activeTile.detail}
            </p>
          </div>
          <a
            href="#admissions"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0E2A47] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Join Our Community
          </a>
        </div>
      </div>
    </section>
  );
}
