import React from "react";
import { Link, Outlet } from "react-router-dom";
 
export default function AdminLayout() {
  return (
<div>
<h2>Admin Panel</h2>
<nav className="nav">
<Link to="/admin">All SCPs</Link>
<Link to="/admin/new">Add New</Link>
</nav>
<Outlet />
</div>
  );
}