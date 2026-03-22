import React, { useState } from "react";

import { Link } from "react-router-dom";
import {
  FaThLarge,
  FaUsers,
  FaEdit,
  FaChevronCircleUp,
  FaChevronDown,
  FaList,
  FaFile,
  FaSearch,
  FaCommentAlt,
} from "react-icons/fa";

const AdminSidebar = () => {
  const [openMenus, setOpenMenus] = useState({
    category: false,
    food: false,
    orders: false,
  });
  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };
  return (
    <div className="bg-dark text-white sidebar">
      <div className="p-3">
        <div className="text-center p-3 border-bottom">
          <img
            src="/images/admin.jpg"
            alt="asmin image"
            className="img-fluid rounded-circle mb-2"
            style={{ width: "70px", height: "70px" }}
          />
          <h6 className="mb-0">Admin</h6>
        </div>
      </div>
      <div className="list-group list-group-flush">
        <Link
          to="/admin-dashboard"
          className="list-group-item list-group-item-action bg-dark text-white border-0"
        >
          <FaThLarge className="me-2" />
          Dashboard
        </Link>
        <div className="list-group list-group-flush">
          <Link
            to="/admin-users"
            className="list-group-item list-group-item-action bg-dark text-white"
          >
            <FaUsers className="me-2" /> Registered Users
          </Link>
        </div>

        <button
          onClick={() => toggleMenu("category")}
          className="list-group-item list-group-item-action bg-dark text-white border-0"
        >
          <FaEdit className="me-2" /> Food Category{" "}
          {openMenus.category ? <FaChevronCircleUp /> : <FaChevronDown />}
        </button>
        {openMenus.category && (
          <div className="ps-4">
            <Link
              to="/add-category"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Add Category
            </Link>
            <Link
              to="/manage-category"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Manage Category
            </Link>
          </div>
        )}

        <button
          onClick={() => toggleMenu("food")}
          className="list-group-item list-group-item-action bg-dark text-white border-0"
        >
          <FaEdit className="me-2" /> Food Item{" "}
          {openMenus.food ? <FaChevronCircleUp /> : <FaChevronDown />}
        </button>
        {openMenus.food && (
          <div className="ps-4">
            <Link
              to="/add-food"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Add Food Item
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Manage Food Item
            </Link>
          </div>
        )}

        <button
          onClick={() => toggleMenu("orders")}
          className="list-group-item list-group-item-action bg-dark text-white border-0"
        >
          <FaList className="me-2" /> Orders{" "}
          {openMenus.orders ? <FaChevronCircleUp /> : <FaChevronDown />}
        </button>
        {openMenus.orders && (
          <div className="ps-4">
            <Link
              to="/admin-food-category"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Not Confirmed
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Confirmed
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Being Prepared
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Food Pickup
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Delivered
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              Cancelled
            </Link>
            <Link
              to="/admin-food-item"
              className="list-group-item list-group-item-action bg-dark text-white border-0"
            >
              All Orders
            </Link>
          </div>
        )}

        <div className="list-group list-group-flush">
          <Link
            to="/admin-search"
            className="list-group-item list-group-item-action bg-dark text-white"
          >
            <FaFile className="me-2" />
            B/W Date Reports
          </Link>
        </div>

        <div className="list-group list-group-flush">
          <Link
            to="/admin-search"
            className="list-group-item list-group-item-action bg-dark text-white"
          >
            <FaSearch className="me-2" />
            Search
          </Link>
        </div>

        <div className="list-group list-group-flush">
          <Link
            to="/admin-search"
            className="list-group-item list-group-item-action bg-dark text-white"
          >
            <FaCommentAlt className="me-2" />
            Manage Reviews
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
