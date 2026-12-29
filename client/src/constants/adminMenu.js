import {
  ADMIN_DASHBOARD_ROUTE,
  ADMIN_CATEGORIES_ROUTE,
  ADMIN_INVENTORY_ROUTE,
  ADMIN_ORDERS_ROUTE,
  ADMIN_PRODUCTS_ROUTE,
  ADMIN_CUSTOMER_ROUTE,
  ADMIN_SELLERS_ROUTE,
  ADMIN_PROFILE_ROUTE,
  ADMIN_REPORTS_ROUTE,
  ADMIN_SETTINGS_ROUTE,
} from "./routes";

export const adminMenu = [
  {
    label: "Dashboard",
    route: ADMIN_DASHBOARD_ROUTE,
    icon: "/icons/admin/Home.svg",
    isAdminOnly: false,
  },
  {
    label: "Categories",
    route: ADMIN_CATEGORIES_ROUTE,
    icon: "/icons/admin/categories.svg",
    isAdminOnly: false,
  },
  {
    label: "Inventory",
    route: ADMIN_INVENTORY_ROUTE,
    icon: "/icons/admin/Inventory.svg",
    isAdminOnly: false,
  },
  {
    label: "Orders",
    route: ADMIN_ORDERS_ROUTE,
    icon: "/icons/admin/Orders.svg",
    isAdminOnly: false,
  },
  {
    label: "Products",
    route: ADMIN_PRODUCTS_ROUTE,
    icon: "/icons/admin/Products.svg",
    isAdminOnly: false,
  },
  {
    label: "Customer",
    route: ADMIN_CUSTOMER_ROUTE,
    icon: "/icons/admin/Customers.svg",
    isAdminOnly: false,
  },
  {
    label: "Sellers",
    route: ADMIN_SELLERS_ROUTE,
    icon: "/icons/admin/Sellers.svg",
    isAdminOnly: false,
  },
  {
    label: "Profile",
    route: ADMIN_PROFILE_ROUTE,
    icon: "/icons/admin/Profile.svg",
    isAdminOnly: false,
  },
  {
    label: "Reports",
    route: ADMIN_REPORTS_ROUTE,
    icon: "/icons/admin/Reports.svg",
    isAdminOnly: false,
  },
  {
    label: "Settings",
    route: ADMIN_SETTINGS_ROUTE,
    icon: "/icons/admin/Setting.svg",
    isAdminOnly: false,
  },
];

export default adminMenu;
