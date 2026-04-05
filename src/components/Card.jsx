import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { useState } from "react";

function Card({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
  <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden">

    {/* IMAGE */}
    <div className="w-full h-52 bg-gray-100 flex items-center justify-center overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="max-h-full max-w-full object-contain"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
        }}
      />
    </div>

    {/* CONTENT */}
    <div className="p-4">
      <h3 className="font-semibold text-lg">{product.name}</h3>

      <p className="text-indigo-600 font-bold text-lg">
        ₹{product.price}
      </p>

      <div className="flex gap-2 mt-3">
        <Link to={`/product/${product.id}`}>
  <button className="border px-3 py-1 rounded-lg">
    View
  </button>
</Link>
        <button
  onClick={handleAdd}
  className="bg-indigo-600 text-white px-3 py-1 rounded-lg"
>
  {added ? "Added ✓" : "Add"}
</button>
      </div>
    </div>

  </div>
);
}

export default Card;