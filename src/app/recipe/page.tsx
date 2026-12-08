import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { RECIPE_ELEMENTS } from '@/data/story';

export const metadata: Metadata = {
  title: '1889 Formula',
  description: 'The four authentic elements of a Neapolitan Pizza Margherita.',
};

export default function RecipePage() {
  return (
    <>
      <Navbar />
      <main className="editorial-page">
        <div className="epilogue-inner">
          <div className="epilogue-head">
            <span className="ep-tag">NAPOLI · JUNE 11, 1889</span>
            <h1>The Royal Margherita Formula</h1>
            <p>
              Four disciplined elements—San Marzano tomatoes, Mozzarella di Bufala, fresh sweet
              basil, and 48-hour Tipo 00 dough baked at 485°C for 90 seconds.
            </p>
          </div>

          <div className="recipe-grid">
            {RECIPE_ELEMENTS.map((item) => (
              <article key={item.id} className="recipe-card">
                <span className={`rc-dot rc-${item.swatch}`} />
                <span className="rc-num">{item.order}</span>
                <h3>{item.name}</h3>
                <p>{item.description.en}</p>
              </article>
            ))}
          </div>

          <div className="epilogue-cta">
            <Link href="/" className="btn-vintage">
              Watch Interactive Chronicle
            </Link>
            <Link href="/history" className="btn-vintage btn-vintage-outline">
              Read Archival Timeline
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
