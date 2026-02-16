import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let url = `http://localhost:5000/products?`;

    if (search) url += `search=${search}&`;
    if (category) url += `category=${category}`;

    fetch(url, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [search, category]);

  return (
    <div>
      <h1>Products</h1>

      <div className="search-container">
        <select
          className="category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="mobile">Mobile</option>
          <option value="laptop">Laptop</option>
          <option value="accessories">Accessories</option>
          <option value="gaming">Gaming</option>
          <option value="wear">Wear</option>
        </select>

        <input
          type="text"
          className="search-input"
          placeholder="Search in selected category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products */}
      <div className="products-container">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <Link to={`/products/${product._id}`}>
              <h2>{product.name}</h2>
              <span>${product.price}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
