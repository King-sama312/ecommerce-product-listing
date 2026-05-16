import { CloseIcon } from '../assets/icons';
import Rating from './Rating';
import { discountedPrice } from '../utils/helpers';

const QuickViewModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-gray-100 z-10"
        >
          <CloseIcon />
        </button>
        <div className="grid md:grid-cols-2 gap-0">
          <div className="bg-gray-100">
            <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover max-h-96 md:max-h-full" />
          </div>
          <div className="p-8 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{product.brand}</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="text-xs font-medium text-gray-500">{product.category}</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h2>
            <div className="mb-4">
              <Rating value={product.rating} />
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl font-bold text-gray-900">${discountedPrice(product)}</span>
              {product.discountPercentage > 0 && (
                <>
                  <span className="text-lg text-gray-400 line-through">${product.price}</span>
                  <span className="text-sm font-medium text-red-500 bg-red-50 px-2 py-1 rounded-lg">
                    Save {Math.round(product.discountPercentage)}%
                  </span>
                </>
              )}
            </div>
            <p className={`text-sm font-medium mb-8 ${product.stock > 10 ? 'text-green-600' : 'text-amber-600'}`}>
              {product.stock > 10 ? '✓ In Stock' : `Only ${product.stock} left`}
            </p>

            <div className="mt-auto flex gap-3">
              <button
                onClick={() => { onAddToCart(product); onClose(); }}
                className="flex-1 bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-800 active:scale-95 transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;