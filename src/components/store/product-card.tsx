import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { rupiah, type Product } from '@/lib/store';

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return <article className="product-card">
    <div className="product-image-wrap">
      <img src={product.image} alt={product.name} width={768} height={512} loading="lazy" />
      {product.badge && <span className="product-badge">{product.badge}</span>}
    </div>
    <div className="product-card-body">
      <span className="category-label">{product.category}</span>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <span className="product-detail">{product.detail}</span>
      <div className="product-card-bottom"><strong>{rupiah(product.price)}</strong>
        <Button asChild variant="product" size="sm">
          {featured ? <Link to="/produk" search={{ category: product.category }}>Lihat Produk <ArrowUpRight /></Link> : <Link to="/checkout" search={{ product: product.id }}>Beli Sekarang <ArrowUpRight /></Link>}
        </Button>
      </div>
    </div>
  </article>;
}
