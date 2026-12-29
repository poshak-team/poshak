import React from "react";
import AdminShell from "../_components/AdminShell";

const AdminLayout = ({ children }) => {
  return (
    <>
      <AdminShell>{children}</AdminShell>
    </>
  );
};

export default AdminLayout;
