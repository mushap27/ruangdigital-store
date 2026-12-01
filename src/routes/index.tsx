import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, LayoutTemplate, Play, PenTool, Download, ShieldCheck, Sparkles, Check, MousePointer2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/product-card";
import { products, categories } from "@/lib/store";
import workspace from "@/assets/digital-workspace.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ruang Digital — Produk Digital untuk Kebutuhanmu" },
    { name: "description", content: "Temukan e-book, template, kelas online, dan desain praktis untuk belajar, berkarya, dan mewujudkan ide bersama Ruang Digital." },
    { property: "og:title", content: "Ruang Digital — Produk Digital untuk Kebutuhanmu" },
    { property: "og:description", content: "Bekal digital pilihan untuk ide besar dan langkah berikutnya." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const categoryIcons = [BookOpen, LayoutTemplate, Play, PenTool];
const categoryDescriptions = ['Wawasan baru, kapan saja', 'Lebih praktis, lebih produktif', 'Skill baru, peluang baru', 'Bebaskan ide kreatifmu'];

function Index() {
  return <main>
    <section className="home-hero">
      <img className="hero-image" src={workspace} alt="Laptop, e-book, dan lembar desain untuk berkarya secara digital" width={1536} height={768} fetchPriority="high" />
      <div className="site-container hero-inner"><div className="hero-copy">
        <span className="hero-eyebrow"><span /> RUANG UNTUK IDE BESARMU</span>
        <h1>Temukan Produk{' '}<br />Digital untuk<br /><span>Kebutuhanmu.</span></h1>
        <p>Bekal untuk belajar, berkarya, dan melangkah lebih jauh.<br className="desktop-break" /> Produk digital pilihan, praktis dan siap kamu akses.</p>
        <Button asChild size="lg" className="hero-cta"><Link to="/produk" search={{ category: 'Semua' }}>Jelajahi Produk <ArrowUpRight /></Link></Button>
        <div className="hero-checks"><span><Check /> Akses mudah</span><span><Check /> Sekali beli, milikmu</span></div>
      </div></div>
      <div className="hero-caption"><span className="hero-caption-icon"><Sparkles size={18} /></span><div><strong>Ide kecil. Kemungkinan besar.</strong><span>Mulai langkah kreatifmu hari ini.</span></div></div>
    </section>
    <div className="trust-strip"><div className="site-container trust-inner"><span><Download /> Format digital, akses praktis</span><span><ShieldCheck /> Produk pilihan berkualitas</span><span><Sparkles /> Untuk belajar & berkarya</span><span className="trust-last"><Check /> Siap untuk langkah barumu</span></div></div>
    <section className="site-container category-section"><div className="section-heading"><div><span className="eyebrow">MULAI DARI MINATMU</span><h2>Ruang untuk setiap kebutuhan</h2></div><p>Temukan yang paling cocok untukmu.</p></div><div className="category-grid">{categories.map((category, index) => {
      const Icon = categoryIcons[index] ?? BookOpen;
      return <Link to="/produk" search={{ category }} className={`category-tile category-tone-${index}`} key={category}><span className="category-icon"><Icon /></span><div><h3>{category}</h3><p>{categoryDescriptions[index]}</p></div><ArrowUpRight size={19} className="category-arrow" /></Link>;
    })}</div></section>
    <section className="site-container featured-section"><div className="section-heading"><div><span className="eyebrow">DIPILIH UNTUKMU</span><h2>Produk unggulan<span className="text-primary">.</span></h2><p>Favorit untuk membantu ide dan ambisimu tumbuh.</p></div><Button variant="link" asChild><Link to="/produk" search={{ category: 'Semua' }}>Lihat Semua Produk <ArrowRight /></Link></Button></div><div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} featured />)}</div></section>
    <section className="why-section"><div className="site-container why-inner"><div className="why-intro"><span className="eyebrow">LEBIH DARI SEKADAR PRODUK</span><h2>Bekal digital.<br />Dampak nyata.</h2><p>Di Ruang Digital, setiap produk adalah awal<br className="desktop-break" /> dari sesuatu yang lebih besar.</p></div><div className="benefit-grid">{[{ icon: ShieldCheck, title: 'Dipilih dengan cermat', text: 'Produk relevan yang siap mendukung kebutuhanmu.' }, { icon: Download, title: 'Praktis, tanpa ribet', text: 'Format digital yang mudah digunakan di mana saja.' }, { icon: Sparkles, title: 'Investasi untuk dirimu', text: 'Wawasan dan inspirasi baru untuk terus berkembang.' }].map(item => <div className="benefit" key={item.title}><item.icon /><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div></section>
    <section className="site-container how-section"><div className="section-heading"><div><span className="eyebrow">SEDERHANA DARI AWAL</span><h2>Tiga langkah, banyak kemungkinan.</h2></div></div><div className="how-grid">{[{ icon: MousePointer2, title: 'Pilih produkmu', text: 'Jelajahi dan temukan yang kamu butuhkan.' }, { icon: CreditCard, title: 'Lengkapi pesanan', text: 'Isi data diri dan pilih metode pembayaran.' }, { icon: Download, title: 'Siap melangkah', text: 'Produk digital menjadi bekal ide barumu.' }].map((item, i) => <div className="how-item" key={item.title}><span className="how-number">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><item.icon /></div>)}</div></section>
  </main>;
}
