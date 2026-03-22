import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddFood = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category: "",
    item_name: "",
    item_description: "",
    item_price: "",
    image: null,
    item_quantity: "",
  });
  useEffect(() => {
    fetch("http://localhost:8000/api/categories/")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
      });
  }, []);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = async (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("category", formData.category);
    data.append("item_name", formData.item_name);
    data.append("item_description", formData.item_description);
    data.append("item_quantity", formData.item_quantity);
    data.append("item_price", formData.item_price);
    data.append("image", formData.image);
    try {
      const response = await fetch("http://localhost:8000/api/add-food-item/", {
        method: "POST",
        body: data,
      });

      const result = await response.json();
      console.log(result);
      if (response.status === 201) {
        toast.success(result.message);
      } else {
        toast.error(result.item_quantity);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error connecting to server");
    }
  };

  return (
    <AdminLayout>
      <ToastContainer autoClose={2000} position="top-right" />

      <div className="row">
        <div className="col-md-8">
          <div className="p-4 shadow-sm rounded">
            <h4 className="mb-4">
              <i className="fas fa-plus-circle text-primary me-2"></i> Add Food
              Item
            </h4>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="mb-3">
                <label htmlFor="food_category" className="form-label">
                  Food Category
                </label>
                <select
                  name="category"
                  className="form-select"
                  onChange={handleChange}
                  value={formData.category}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="item_name" className="form-label">
                  Food Item Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="item_name"
                  name="item_name"
                  placeholder="Enter Food Item Name"
                  onChange={handleChange}
                  value={formData.item_name}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="item_description" className="form-label">
                  Description
                </label>
                <textarea
                  className="form-control"
                  id="item_description"
                  name="item_description"
                  placeholder="Enter Food Description"
                  onChange={handleChange}
                  value={formData.item_description}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="item_quantity" className="form-label">
                  Quantity
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="item_quantity"
                  name="item_quantity"
                  placeholder="e.g 2 pcs"
                  onChange={handleChange}
                  value={formData.item_quantity}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="item_price" className="form-label">
                  Price
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="item_price"
                  name="item_price"
                  placeholder="Enter Food Description"
                  onChange={handleChange}
                  value={formData.item_price}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="image" className="form-label">
                  Image
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="image"
                  name="image"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
              <button type="submit" className="btn btn-primary mt-2">
                <i className="fas fa-plus me-2"></i>Add Food Item
              </button>
            </form>
          </div>
        </div>
        <div className="col-md-4 d-flex justify-content-center">
          <i
            className="fas fa-utensils"
            style={{ fontSize: "180px", color: "#e5e5e5" }}
          ></i>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AddFood;
