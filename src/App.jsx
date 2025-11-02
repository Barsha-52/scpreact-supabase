import React from "react";
import { Outlet, Link } from "react-router-dom";
import NavMenu from "./components/NavMenu.jsx";
 
export default function App() {
  return (
<div className="container">
<header className="header">
<div className="brand">SCP Foundation</div>
<nav className="nav">
<Link to="/">Public</Link>
<Link to="/admin">Admin</Link>
</nav>
</header>
 
      <div className="main">
<NavMenu />
<div className="content">
<Outlet />
</div>
</div>
</div>
  );
}