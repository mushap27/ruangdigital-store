import { createFileRoute, Link } from '@tanstack/react-router';
import { Search, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/store/product-card';
import { catalogSearch, categories, filterProducts } from '@/lib/store';

export const Route = createFileRoute('/produk')({
  validateSearch: search => catalogSearch.parse(search),
  head: () => ({ meta: [
    { title: 'Semua Produk — Ruang Digital' },
    { name: 'description', content: 'Temukan e-book, template, kelas online, dan desain untuk belajar dan berkarya di Ruang Digital.' },
    { property: 'og:title', content: 'Semua Produk — Ruang Digital' },
    { property: 'og:description', content: 'Pilihan produk digital untuk langkah besar dan ide kreatifmu.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ProductsPage,
});
function ProductsPage() {
  const { category } = Route.useSearch();
  const [query, setQuery] = useState('');
  const filtered = filterProducts(query, category);
  return <main><section className="catalog-intro"><div className="site-container"><div className="breadcrumb"><Link to="/">Beranda</Link><ArrowRight size={12} /><span>Produk</span></div><span className="eyebrow">PILIHAN UNTUK SETIAP IDE</span><h1>Semua Produk<span className="text-primary">.</span></h1><p>Temukan bekal baru untuk belajar, berkarya, dan berkembang.</p></div></section>
  <section className="site-container catalog-section"><div className="catalog-toolbar"><div className="search-field"><Search size={20} /><Input aria-label="Cari produk" placeholder="Cari produk yang kamu butuhkan..." maxLength={100} value={query} onChange={event => setQuery(event.target.value)} /></div><span className="catalog-count">{filtered.length} produk ditemukan</span></div><div className="category-filters"><SlidersHorizontal size={18} aria-hidden="true" />{(['Semua', ...categories] as const).map(item => <Button key={item} variant={category === item ? 'default' : 'outline'} asChild size="sm"><Link to="/produk" search={{ category: item }}>{item}</Link></Button>)}</div>
  {filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><Search size={32} /><h2>Produk belum ditemukan</h2><p>Coba kata kunci lain atau pilih kategori berbeda.</p><Button onClick={() => setQuery('')} variant="outline">Hapus pencarian</Button></div>}
  <div className="catalog-note"><span>Ide bagus layak mendapat bekal yang tepat.</span><span>Selamat menemukan produk favoritmu <ArrowRight size={16} /></span></div>
  </section></main>;
}
