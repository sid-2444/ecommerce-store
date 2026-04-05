import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";

function Cart() {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">🛒 Your Cart</h2>

      {cart.length === 0 && (
        <p className="text-gray-500">Cart is empty</p>
      )}

      {cart.map(item => (
        <div key={item.id} className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl mb-3 shadow">
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p>₹{item.price} × {item.quantity}</p>
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="text-red-500 hover:scale-110 transition"
          >
            ❌
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3 className="text-xl font-bold mt-4">Total: ₹{total}</h3>

          <button
            onClick={() => dispatch(clearCart())}
            className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;