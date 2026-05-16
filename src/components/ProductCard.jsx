import Rating from './Rating';
import { discountedPrice } from '../utils/helpers';

const ProductCard = ({ product, onQuickView, onAddToCart }) => (
  <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300 flex flex-col">
    {/* Image */}
    <div className="relative aspect-4/3 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      {product.discountPercentage > 0 && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
        className="absolute bottom-3 right-3 bg-white/90 backdrop-blur text-gray-800 text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
      >
        Quick View
      </button>
    </div>

    {/* Content */}
    <div className="p-5 flex flex-col flex-1">
      <div className="flex items-start justify-between gap-2 mb-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
          {product.brand}
        </span>
        <span className="text-[11px] font-medium px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
          {product.category}
        </span>
      </div>

      <h3
        className="font-semibold text-gray-900 mb-1 line-clamp-1 cursor-pointer hover:text-gray-600"
        onClick={() => onQuickView(product)}
      >
        {product.title}
      </h3>
      <p className="text-sm text-gray-500 line-clamp-2 mb-3 flex-1">{product.description}</p>

      <div className="mb-4">
        <Rating value={product.rating} />
      </div>

      <div className="flex items-end justify-between mt-auto">
        <div>
          <span className="text-lg font-bold text-gray-900">${discountedPrice(product)}</span>
          {product.discountPercentage > 0 && (
            <span className="ml-2 text-sm text-gray-400 line-through">${product.price}</span>
          )}
        </div>
        <button
          onClick={() => onAddToCart(product)}
          className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-gray-800 active:scale-95 transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

export default ProductCard;
