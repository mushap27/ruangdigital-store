import { z } from 'zod';
import ebook from '@/assets/ebook.jpg';
import resume from '@/assets/resume.jpg';
import course from '@/assets/course.jpg';
import design from '@/assets/design.jpg';

export const categories = ['E-book', 'Template', 'Kelas Online', 'Desain'] as const;
export type Category = typeof categories[number];
export const products = [
  { id: 'ebook-marketing', name: 'E-book Digital Marketing', description: 'Langkah praktis membangun strategi digital dari nol.', category: 'E-book' as Category, price: 79000, image: ebook, detail: 'PDF · 120 halaman', badge: 'Terlaris' },
  { id: 'template-cv', name: 'Template CV Profesional', description: 'Tampil lebih percaya diri dengan CV yang berkesan.', category: 'Template' as Category, price: 49000, image: resume, detail: 'Word & Canva · 12 template', badge: '' },
  { id: 'kelas-video', name: 'Kelas Video Editing', description: 'Ubah ide menjadi video menarik, selangkah demi selangkah.', category: 'Kelas Online' as Category, price: 149000, image: course, detail: 'Video · 24 materi', badge: 'Pilihan kreator' },
  { id: 'desain-instagram', name: 'Paket Desain Instagram', description: 'Konten konsisten dan estetik untuk brand milikmu.', category: 'Desain' as Category, price: 59000, image: design, detail: 'Canva · 50 desain', badge: '' },
];
export type Product = typeof products[number];
export const rupiah = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
export function filterProducts(query: string, category: string) {
  const normalized = query.trim().toLocaleLowerCase('id-ID');
  return products.filter(product => (category === 'Semua' || product.category === category) && `${product.name} ${product.description}`.toLocaleLowerCase('id-ID').includes(normalized));
}
export const catalogSearch = z.object({ category: z.enum(['Semua', ...categories]).catch('Semua') });
export const checkoutSearch = z.object({ product: z.string().max(80).optional() });
export const buyerSchema = z.object({
  name: z.string().trim().min(2, 'Nama lengkap minimal 2 karakter.').max(100, 'Nama maksimal 100 karakter.'),
  email: z.string().trim().email('Masukkan alamat email yang valid.').max(255, 'Email terlalu panjang.'),
  whatsapp: z.string().trim().regex(/^(?:\+62|62|0)8[0-9]{7,12}$/, 'Gunakan nomor WhatsApp yang valid, misalnya 081234567890.'),
  payment: z.enum(['bank', 'qris', 'ewallet'], { error: 'Pilih metode pembayaran.' }),
});
export const quantitySchema = z.number().int().min(1).max(99);
export function orderTotal(price: number, quantity: number) { return price * quantitySchema.parse(quantity); }
