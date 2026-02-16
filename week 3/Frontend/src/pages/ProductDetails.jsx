import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p className="loading">Loading...</p>;

  return (
    <div className="product-details">
      {/* Image */}
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="product-details-img"
        />
      )}

      {/* Info */}
      <div className="product-details-info">
        <h1>{product.name}</h1>

        <p className="price">Price: ${product.price}</p>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Stock:</strong>{" "}
          {product.stock > 0 ? product.stock : "Out of stock"}
        </p>

        <p className="description">
          <strong>Description:</strong> {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
