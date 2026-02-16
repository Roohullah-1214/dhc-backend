import { useState } from "react";

const AddProductForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    stock: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Product added successfully");
      setFormData({
        name: "",
        price: "",
        category: "",
        description: "",
        image: "",
        stock: "",
      });
    } else {
      alert("Failed to add product");
    }
  };

  return (
    <form className="product-form" onSubmit={submitHandler}>
      <h2>Add New Product</h2>

      <input name="name" placeholder="Product Name" value={formData.name} onChange={changeHandler} required />
      <input name="price" type="number" placeholder="Price" value={formData.price} onChange={changeHandler} required />
      <input name="category" placeholder="Category" value={formData.category} onChange={changeHandler} required />
      <input name="image" placeholder="Image URL" value={formData.image} onChange={changeHandler} />
      <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={changeHandler} />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={changeHandler} />

      <button>Add Product</button>
    </form>
  );
};

export default AddProductForm;
