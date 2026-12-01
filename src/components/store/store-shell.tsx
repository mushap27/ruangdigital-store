import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight, Layers2, ShoppingBag, Mail, Menu, X, Instagram } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function StoreHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: state => state.location.pathname });
  return <header className="store-header"><div className="site-container header-inner">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Layers2 /></span><span>Ruang<span className="text-primary"> Digital</span><span className="brand-dot">.</span></span></Link>
    <nav className="desktop-nav" aria-label="Navigasi utama"><Link to="/" className={pathname === '/' ? 'nav-active' : ''}>Beranda</Link><Link to="/produk" search={{ category: 'Semua' }} className={pathname === '/produk' ? 'nav-active' : ''}>Produk</Link></nav>
    <div className="header-actions"><Button asChild variant="ghost" size="icon"><Link to="/checkout" search={{}} aria-label="Keranjang" title="Keranjang"><ShoppingBag /></Link></Button><span className="header-divider" /><Button variant="outline" className="login-button" aria-disabled="true" title="Masuk — tampilan contoh">Masuk <ArrowUpRight /></Button><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
  </div>{open && <nav className="mobile-nav site-container" aria-label="Navigasi ponsel"><Link to="/" onClick={() => setOpen(false)}>Beranda</Link><Link to="/produk" search={{ category: 'Semua' }} onClick={() => setOpen(false)}>Produk</Link></nav>}</header>;
}
export function StoreFooter() {
  return <footer className="store-footer"><div className="site-container footer-main"><div><Link to="/" className="brand"><span className="brand-mark"><Layers2 /></span><span>Ruang<span className="text-primary"> Digital</span>.</span></Link><p>Ruang untuk belajar, berkarya,<br />dan mewujudkan ide hebatmu.</p></div><div className="footer-links"><span>Jelajahi</span><Link to="/">Beranda</Link><Link to="/produk" search={{ category: 'Semua' }}>Produk</Link></div><div className="footer-links"><span>Mari terhubung</span><a href="mailto:halo@ruangdigital.example"><Mail size={16} /> halo@ruangdigital.example</a><span className="footer-contact"><Instagram size={16} /> @ruangdigital.contoh</span><small>Informasi kontak contoh</small></div></div><div className="site-container footer-bottom"><span>© 2026 Ruang Digital. Semua hak dilindungi.</span><span>Dibuat untuk langkah besarmu <ArrowUpRight size={14} /></span></div></footer>;
}
