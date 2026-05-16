import { CloseIcon, MinusIcon, PlusIcon, TrashIcon } from '../assets/icons';
import { discountedPrice } from '../utils/helpers';

const CartDrawer = ({ isOpen, onClose, cart, cartCount, cartTotal, onUpdateQty, onRemoveFromCart }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold">Shopping Cart ({cartCount})</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 text-gray-400">Your cart is empty</div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-xl bg-gray-100" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-gray-900 truncate">{item.title}</h4>
                  <p className="text-xs text-gray-500 mb-2">{item.brand}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-2 py-1">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="p-1 hover:text-gray-900 text-gray-500">
                        <MinusIcon />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="p-1 hover:text-gray-900 text-gray-500">
                        <PlusIcon />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">${discountedPrice(item) * item.qty}</p>
                      <button onClick={() => onRemoveFromCart(item.id)} className="text-gray-400 hover:text-red-500 mt-1">
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-xl font-bold">${cartTotal}</span>
            </div>
            <button className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-800 transition-colors">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
