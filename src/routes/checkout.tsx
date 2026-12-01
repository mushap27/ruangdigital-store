import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, CreditCard, LockKeyhole, Minus, Plus, QrCode, Wallet, ShoppingBag } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { buyerSchema, checkoutSearch, products, rupiah, orderTotal } from '@/lib/store';

export const Route = createFileRoute('/checkout')({
  validateSearch: search => checkoutSearch.parse(search),
  head: () => ({ meta: [
    { title: 'Checkout — Ruang Digital' },
    { name: 'description', content: 'Lengkapi data pembeli dan pilihan pembayaran untuk produk digital pilihanmu di Ruang Digital.' },
    { property: 'og:title', content: 'Checkout — Ruang Digital' },
    { property: 'og:description', content: 'Selesaikan pilihan produk digitalmu dengan mudah.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: CheckoutPage,
});
const paymentMethods = [{ id: 'bank', title: 'Transfer Bank', detail: 'BCA, BNI, BRI, Mandiri', icon: CreditCard }, { id: 'qris', title: 'QRIS', detail: 'Semua aplikasi pembayaran', icon: QrCode }, { id: 'ewallet', title: 'E-wallet', detail: 'GoPay, OVO, DANA', icon: Wallet }] as const;
function CheckoutPage() {
  const search = Route.useSearch();
  const product = products.find(item => item.id === search.product);
  const [quantity, setQuantity] = useState(1);
  const [payment, setPayment] = useState('bank');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<{ name: string; email: string; payment: string } | null>(null);
  if (!product) return <main className="site-container empty-checkout"><ShoppingBag size={48} /><span className="eyebrow">KERANJANGMU</span><h1>{search.product ? 'Produk tidak ditemukan' : 'Belum ada produk pilihan'}</h1><p>Temukan produk digital yang cocok untuk langkah berikutnya.</p><Button asChild size="lg"><Link to="/produk" search={{ category: 'Semua' }}>Jelajahi Produk <ArrowRight /></Link></Button></main>;
  const total = orderTotal(product.price, quantity);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = buyerSchema.safeParse({ name: data.get('name'), email: data.get('email'), whatsapp: data.get('whatsapp'), payment });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) { const key = String(issue.path[0]); if (!nextErrors[key]) nextErrors[key] = issue.message; }
      setErrors(nextErrors); return;
    }
    setErrors({});
    setConfirmation({ name: result.data.name, email: result.data.email, payment: result.data.payment });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (confirmation) return <main className="site-container confirmation-page"><div className="confirmation-icon"><CheckCircle2 size={40} /></div><span className="eyebrow">TERIMA KASIH, {confirmation.name.toLocaleUpperCase('id-ID')}</span><h1>Pesanan berhasil dibuat<span className="text-primary">.</span></h1><p>Produk pilihanmu sudah masuk ke ringkasan pesanan.</p><div className="confirmation-summary"><img src={product.image} alt={product.name} width={120} height={80} /><div><h2>{product.name}</h2><p>{quantity} produk · {paymentMethods.find(method => method.id === confirmation.payment)?.title}</p></div><strong>{rupiah(total)}</strong></div><div className="demo-notice"><strong>Konfirmasi pesanan contoh</strong><p>Belum ada pembayaran yang diproses atau email yang dikirim ke {confirmation.email}. Data pesanan tidak disimpan.</p></div><Button asChild size="lg"><Link to="/produk" search={{ category: 'Semua' }}>Kembali ke Produk <ArrowRight /></Link></Button></main>;
  return <main className="site-container checkout-page"><Link to="/produk" search={{ category: 'Semua' }} className="back-link"><ArrowLeft size={16} /> Kembali ke Produk</Link><div className="checkout-heading"><span className="eyebrow">SELANGKAH LAGI UNTUK IDE BARUMU</span><h1>Checkout<span className="text-primary">.</span></h1><p>Lengkapi pesananmu dan mulai langkah berikutnya.</p></div><div className="checkout-grid"><form id="checkout-form" onSubmit={submit} noValidate><section className="checkout-form-section"><h2><span className="step-number">1</span> Data pembeli</h2><p>Gunakan data yang benar untuk pesananmu.</p>{[{ key: 'name', label: 'Nama lengkap', placeholder: 'Nama lengkap kamu', type: 'text', limit: 100, autocomplete: 'name' }, { key: 'email', label: 'Alamat email', placeholder: 'nama@email.com', type: 'email', limit: 255, autocomplete: 'email' }, { key: 'whatsapp', label: 'Nomor WhatsApp', placeholder: '081234567890', type: 'tel', limit: 16, autocomplete: 'tel' }].map(field => <div className="form-field" key={field.key}><label htmlFor={field.key}>{field.label} <span className="text-destructive">*</span></label><Input id={field.key} name={field.key} type={field.type} placeholder={field.placeholder} maxLength={field.limit} autoComplete={field.autocomplete} required aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${field.key}-error` : undefined} />{errors[field.key] && <p className="field-error" id={`${field.key}-error`} role="alert">{errors[field.key]}</p>}</div>)}</section><section className="checkout-form-section"><h2><span className="step-number">2</span> Metode pembayaran</h2><div className="payment-options">{paymentMethods.map(method => <label key={method.id} className={`payment-option ${payment === method.id ? 'payment-selected' : ''}`}><input type="radio" name="payment" value={method.id} checked={payment === method.id} onChange={() => setPayment(method.id)} /><method.icon size={22} /><span><strong>{method.title}</strong><small>{method.detail}</small></span><span className="payment-check">{payment === method.id && <Check size={13} />}</span></label>)}</div></section></form><aside className="order-panel"><h2>Ringkasan pesanan</h2><div className="order-product"><img src={product.image} alt={product.name} width={112} height={90} /><div><span className="category-label">{product.category}</span><h3>{product.name}</h3><strong>{rupiah(product.price)}</strong></div></div><div className="quantity-row"><span>Jumlah</span><div className="quantity-control"><Button variant="ghost" size="icon" aria-label="Kurangi jumlah" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}><Minus /></Button><span aria-live="polite">{quantity}</span><Button variant="ghost" size="icon" aria-label="Tambah jumlah" disabled={quantity >= 99} onClick={() => setQuantity(quantity + 1)}><Plus /></Button></div></div><div className="price-row"><span>Subtotal</span><span>{rupiah(total)}</span></div><div className="price-row"><span>Biaya tambahan</span><span className="text-primary">Gratis</span></div><div className="total-row"><strong>Total pembayaran</strong><strong>{rupiah(total)}</strong></div><Button type="submit" form="checkout-form" size="lg" className="order-submit">Buat Pesanan <ArrowRight /></Button><p className="checkout-security"><LockKeyhole size={14} /> Checkout contoh · tanpa pembayaran nyata</p></aside></div></main>;
}
