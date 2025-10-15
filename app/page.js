import Image from 'next/image';
import styles from './page.module.css';
import { NavBar } from '../components/NavBar';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import products from '../data/products';

export default function HomePage() {
  return (
    <div className="page">
      <NavBar />

      <main id="main">
        {/* Hero Section */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-content">
            <h1 id="hero-heading" className="headline">Elevate Your Everyday</h1>
            <p className="subhead">Timeless essentials crafted for comfort, quality, and lasting style.</p>
            <div>
              <a className="cta" href="#products">Shop Now</a>
            </div>
          </div>
          <div className="hero-media" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1920&auto=format&fit=crop"
              alt="Curated collection of elegant essentials arranged on a neutral backdrop"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              fill
              priority
              className="hero-image"
            />
          </div>
        </section>

        {/* Product Grid */}
        <section id="products" className="products" aria-labelledby="products-heading">
          <div className="container">
            <h2 id="products-heading" className="section-title">Featured Pieces</h2>
            <div className="grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
