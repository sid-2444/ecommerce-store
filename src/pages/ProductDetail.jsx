import { useParams } from "react-router-dom";
import products from "../api/products.json";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id == id);

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
      <img src={product.image} className="w-full h-80 object-cover rounded" />

      <h2 className="text-2xl font-bold mt-4">{product.name}</h2>
      <p className="text-primary text-xl font-bold">₹{product.price}</p>
    </div>
  );
}

export default ProductDetail;