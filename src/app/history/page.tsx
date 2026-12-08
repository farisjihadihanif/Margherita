import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { STORY_CHAPTERS } from '@/data/story';

export const metadata: Metadata = {
  title: 'History',
  description: 'Seven eras tracing Pizza Margherita from ancient wood-fired flatbreads to global craft.',
};

export default function HistoryPage() {
  return (
    <>
      <Navbar />
      <main className="editorial-page">
        <div className="epilogue-inner">
          <div className="epilogue-head">
            <span className="ep-tag">ARCHIVAL TIMELINE</span>
            <h1>Five Centuries of Craft</h1>
            <p>
              From humble wood-fired rounds along the Mediterranean to the royal table of Queen
              Margherita in Naples and modern ovens worldwide.
            </p>
          </div>

          <div className="timeline-list">
            {STORY_CHAPTERS.map((chapter) => (
              <article key={chapter.id} className="timeline-row">
                <div className="timeline-era">{chapter.era}</div>
                <div>
                  <h2>{chapter.title.en}</h2>
                  <p>{chapter.note.en}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="epilogue-cta">
            <Link href="/" className="btn-vintage">
              Return to Interactive Film
            </Link>
            <Link href="/recipe" className="btn-vintage btn-vintage-outline">
              View 1889 Recipe
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
