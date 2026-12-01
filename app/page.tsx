import HeroSection from '@/components/HeroSection';
import CategoryTile from '@/components/CategoryTile';
import InventoryNotice from '@/components/InventoryNotice';
import { categories } from '@/lib/data';

// Refresh the homepage so the notice expires when the show closes in Boca Raton.
export const revalidate = 300;
const showEndsAt = Date.parse('2026-12-05T17:00:00-05:00');

export default function Home() {
  return <>
    {Date.now() < showEndsAt && (
      <p className="bg-brand-gold px-4 py-3 text-center font-semibold text-dark-bg">
        Find our table at Hobby Con USA in Boca Raton on <time dateTime="2026-12-05">Saturday, December 5</time>.
      </p>
    )}
    <HeroSection />
    <div className="container mx-auto px-4 pb-16"><InventoryNotice /></div>
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-3">What we collect</h2>
      <p className="text-text-secondary text-center mb-8">Trading card games and baseball, brought together at Rally Point.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{categories.map(category => <CategoryTile key={category.slug} category={category} />)}</div>
    </section>
  </>;
}
