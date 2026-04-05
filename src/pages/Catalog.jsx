import { useState } from "react";
import products from "../api/products.json";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

function Catalog() {
  const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const [sort, setSort] = useState("");
const [price, setPrice] = useState(100000);
const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Accessories",
  "Home",
  "Beauty",
  "Sports",
];
  let filtered = products.filter((p) => {
  return (
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category) &&
    p.price <= price
  );
});

// Sorting
if (sort === "low") filtered.sort((a, b) => a.price - b.price);
if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  return (
    <div>
      {/* HERO */}
      <div className="mb-6 px-4 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md">
  <h1 className="text-xl font-semibold text-white">
    Shop by Category
  </h1>
  <p className="text-sm text-indigo-100">
    Explore products across different categories
  </p>
</div>
        {/* SEARCH */}
<SearchBar setSearch={setSearch} />

{/* FILTERS */}
<div className="flex flex-wrap gap-4 mt-4">

  {/* CATEGORY */}
  {categories.map((cat) => (
    <button
      key={cat}
      onClick={() => setCategory(cat)}
      className={`px-4 py-2 rounded-full transition ${
        category === cat
          ? "bg-indigo-600 text-white"
          : "bg-gray-200 dark:bg-gray-800"
      }`}
    >
      {cat}
    </button>
  ))}

  {/* SORT */}
  <select
    onChange={(e) => setSort(e.target.value)}
    className="p-2 rounded-lg dark:bg-gray-800"
  >
    <option value="">Sort</option>
    <option value="low">Price: Low → High</option>
    <option value="high">Price: High → Low</option>
  </select>
</div>

{/* PRICE FILTER */}
<div className="mt-4">
  <label className="font-medium">Max Price: ₹{price}</label>
  <input
    type="range"
    min="0"
    max="100000"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
    className="w-full"
  />
</div>
      {/* PRODUCTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {filtered.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;