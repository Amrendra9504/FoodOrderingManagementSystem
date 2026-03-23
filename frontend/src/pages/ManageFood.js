import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { Link } from "react-router-dom";
import { CSVLink } from "react-csv";

const ManageFood = () => {
  const [foods, setFoods] = useState([]);
  const [allfoods, setAllFoods] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8000/api/food-item/")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setAllFoods(data);
      });
  }, []);

  const handleSearch = (s) => {
    const keyword = s.toLowerCase();
    if (!keyword) {
      setFoods(allfoods);
    } else {
      const filtered = allfoods.filter((c) =>
        c.item_name.toLowerCase().includes(keyword),
      );
      setFoods(filtered);
    }
  };
  return (
    <AdminLayout>
      <div>
        <h3 className="text-center text-primary mb-4">
          <i className="fas fa-list me-1"></i>Manage Food Item
        </h3>
        <h5 className="text-end text-muted">
          <i className="fas fa-database me-1"></i>Total Food Item
          <span className="ms-2 badge bg-success">{foods.length}</span>
        </h5>
        <div className="mb-3 d-flex justify-content-between">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search by food name"
            onChange={(e) => handleSearch(e.target.value)}
          />
          <CSVLink
            data={foods}
            filename="foods.csv"
            className="btn btn-success"
          >
            <button className="btn btn-sm btn-success" filename="foods.csv">
              <i className="fas fa-file-csv me-1"></i>Export to CSV
            </button>
          </CSVLink>
        </div>
        <table className="table table-bordered table-hover table-striped">
          <thead className="table-dark">
            <tr>
              <th>Sl No.</th>
              <th>Category Name</th>
              <th>Item Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((food, index) => (
              <tr key={food.id}>
                <th>{index + 1}</th>
                <th>{food.category_name}</th>
                <th>{food.item_name}</th>
                <th>
                  <Link className="btn btn-sm btn-primary me-2">
                    <i className="fas fa-edit me-1"></i> Edit
                  </Link>
                  <button className="btn btn-sm btn-danger">
                    <i className="fas fa-trash-alt me-1"></i> Delete
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default ManageFood;
