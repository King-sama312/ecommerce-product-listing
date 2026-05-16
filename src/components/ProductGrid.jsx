import ProductCard from './ProductCard';

const ProductGrid = ({ products, onQuickView, onAddToCart }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
    {products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        onQuickView={onQuickView}
        onAddToCart={onAddToCart}
      />
    ))}
  </div>
);

export default ProductGrid;
