import Link from 'next/link';
import { Navbar } from '@/components/Navbar';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="editorial-page" style={{ display: 'grid', placeItems: 'center' }}>
        <div className="epilogue-head" style={{ margin: 0 }}>
          <span className="ep-tag">404</span>
          <h1>Page Not Found</h1>
          <p style={{ marginBottom: '2rem' }}>
            The chapter you are looking for does not exist in this chronicle.
          </p>
          <Link href="/" className="btn-vintage">
            Return Home
          </Link>
        </div>
      </main>
    </>
  );
}
