import { describe, expect, it } from 'vitest';
import { buyerSchema, filterProducts, orderTotal } from './store';
const validBuyer = { name: 'Putri Lestari', email: 'putri@example.com', whatsapp: '081234567890', payment: 'qris' };
describe('Checkout input validation', () => {
  it('requires the buyer name', () => { expect(buyerSchema.safeParse({ ...validBuyer, name: '' }).success).toBe(false); });
  it('requires an email address', () => { expect(buyerSchema.safeParse({ ...validBuyer, email: '' }).success).toBe(false); });
  it('rejects malformed email addresses', () => { expect(buyerSchema.safeParse({ ...validBuyer, email: 'putri-at-email' }).success).toBe(false); });
  it('requires WhatsApp number', () => { expect(buyerSchema.safeParse({ ...validBuyer, whatsapp: '' }).success).toBe(false); });
  it('accepts valid buyer data and payment', () => { expect(buyerSchema.parse(validBuyer)).toEqual(validBuyer); });
  it('rejects unknown payment methods', () => { expect(buyerSchema.safeParse({ ...validBuyer, payment: 'unknown' }).success).toBe(false); });
  it('calculates subtotal and total from price and quantity', () => { expect(orderTotal(79000, 2)).toBe(158000); });
});
describe('Product filters', () => {
  it('finds the selected category', () => { expect(filterProducts('', 'E-book').map(item => item.id)).toEqual(['ebook-marketing']); });
  it('matches names without case sensitivity', () => { expect(filterProducts('  CV PROFESIONAL ', 'Semua').map(item => item.id)).toEqual(['template-cv']); });
  it('combines search and category', () => { expect(filterProducts('CV', 'E-book')).toEqual([]); });
});
