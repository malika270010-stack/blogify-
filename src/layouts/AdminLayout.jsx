import React from "react";
import { Outlet } from "react-router-dom";
function AdminLayout() {
  return (
    <>
      <nav>nav</nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default AdminLayout;
