'use client';

import PillarCheckIcon from './PillarCheckIcon';
import { renderWithCitations } from '@/lib/citations';

const QUALITY_BULLETS = [
  'PrograMill 7 milling with excellent surface quality and precision of fit',
  'Material tested beyond industry standards',
  'Reliable, reproducible results with minimal reworking',
  '24/7 oversight with the Ivoclar Monitoring App',
];

export default function QualityCard() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <PillarCheckIcon />
      <h3 className="text-xl font-bold text-[#0a478b] mb-4">Precision</h3>
      <ul className="space-y-2.5 text-gray-600 text-sm leading-relaxed">
        {QUALITY_BULLETS.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span className="text-[#00a651] mt-1.5 shrink-0">•</span>
            <span>{renderWithCitations(bullet, 'quality')}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
