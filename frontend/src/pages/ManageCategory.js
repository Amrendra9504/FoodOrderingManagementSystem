import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { Link } from "react-router-dom";
import { CSVLink } from "react-csv";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [allcategories, setAllCategories] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8000/api/categories/")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setAllCategories(data);
      });
  }, []);

  const handleSearch = (s) => {
    const keyword = s.toLowerCase();
    if (!keyword) {
      setCategories(allcategories);
    } else {
      const filtered = allcategories.filter((c) =>
        c.category_name.toLowerCase().includes(keyword),
      );
      setCategories(filtered);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h3 className="text-center text-primary mb-4">
          <i className="fas fa-list me-1"></i>Manage Food Category
        </h3>
        <h5 className="text-end text-muted">
          <i className="fas fa-database me-1"></i>Total Categories
          <span className="ms-2 badge bg-success">{categories.length}</span>
        </h5>
        <div className="mb-3 d-flex justify-content-between">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search by category name"
            onChange={(e) => handleSearch(e.target.value)}
          />
          <CSVLink
            data={categories}
            filename="categories.csv"
            className="btn btn-success"
          >
            <button
              className="btn btn-sm btn-success"
              filename="categories.csv"
            >
              <i className="fas fa-file-csv me-1"></i>Export to CSV
            </button>
          </CSVLink>
        </div>
        <table className="table table-bordered table-hover table-striped">
          <thead className="table-dark">
            <tr>
              <th>Sl No.</th>
              <th>Category Name</th>
              <th>Creation Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, index) => (
              <tr key={cat.id}>
                <th>{index + 1}</th>
                <th>{cat.category_name}</th>
                <th>{new Date(cat.creation_date).toLocaleString()}</th>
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

export default ManageCategory;
