import Image from 'next/image';

export function ProductCard({ product }) {
  return (
    <article className="card" tabIndex={0} aria-label={`${product.name}, ${product.price}`}> 
      <div className="card-media">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="product-image"
        />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-meta">{product.description}</p>
        <p className="price">{product.price}</p>
      </div>
    </article>
  );
}
