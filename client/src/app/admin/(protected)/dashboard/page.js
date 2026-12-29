import Link from "next/link";
import SalesChart from "./_components/SalesChart";
import Image from "next/image";

export const metadata = { title: "Admin Dashboard | Poshak" };

const stats = [
  {
    label: "Total Orders",
    value: "1,243",
    icon: "/icons/admin/shopping-bag.svg",
  },
  {
    label: "Total Revenue",
    value: "NPR 86,500",
    icon: "/icons/admin/cash.svg",
  },
  { label: "Total Customers", value: "1,042", icon: "/icons/admin/users.svg" },
  { label: "Total Products", value: "1,123", icon: "/icons/admin/box.svg" },
];

const recentOrders = [
  {
    id: "#ORD-1001",
    customer: "Priya Karki",
    amount: "NPR 2,450",
    status: "Delivered",
  },
  {
    id: "#ORD-1002",
    customer: "Ram KC",
    amount: "NPR 1,890",
    status: "Processing",
  },
  {
    id: "#ORD-1003",
    customer: "Sneha KC",
    amount: "NPR 1,250",
    status: "Shipped",
  },
  {
    id: "#ORD-1004",
    customer: "Arjun Singh",
    amount: "NPR 2,500",
    status: "Delivered",
  },
  {
    id: "#ORD-1005",
    customer: "Kavya Sha",
    amount: "NPR 1,200",
    status: "Pending",
  },
];

const lowStock = [
  { name: "White Tee", sku: "PSK-001", stock: 5 },
  { name: "Jacket", sku: "PSK-102", stock: 8 },
  { name: "Mini Skirt", sku: "PSK-221", stock: 4 },
  { name: "Shirt", sku: "PSK-310", stock: 6 },
  { name: "Pants", sku: "PSK-410", stock: 7 },
];

const cardClass = "rounded-[10px] border border-[#B2B2B2] bg-white";

const statusStyles = {
  Delivered: "bg-[#9DF3AF] text-[#0E630B]",
  Processing: "bg-[#C5CBFF] text-[#07215F]",
  Shipped: "bg-[#E6A6FF] text-[#2D0434]",
  Pending: "bg-[#FFDEB0] text-[#EE7621]",
};

const headerCell = "text-[13px] font-medium leading-[1.2] text-[#6B7280]";
const cell = "text-xs leading-[1.2] text-black";
const pill =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[20px] px-2.5 py-[5px] text-xs font-medium";

export default function AdminDashboardPage() {
  return (
    <div className="relative">
      <h1 className="mb-8 font-['Playfair_Display'] text-[32px] leading-normal text-black">
        Admin Dashboard
      </h1>

      {/* Stat cards: 260 x 140, gap 24 */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`${cardClass} flex h-35 w-full flex-col items-center px-2 pt-2.25`}
          >
            <span className="flex size-11.25 items-center justify-center rounded-[11px] bg-[#A0633C]">
              <Image src={s.icon} alt="" width={24} height={24} />
            </span>
            <p className="mt-3 text-center text-sm font-medium leading-normal text-black">
              {s.label}
            </p>
            <p className="mt-2 whitespace-nowrap text-center text-[32px] font-semibold leading-[1.2] text-black">
              {s.value}
            </p>
          </div>
        ))}
      </section>

      {/* Sales overview (705) + Recent orders (386) */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[705fr_386fr] lg:gap-5.5">
        <div className="flex h-65.5 flex-col gap-2 rounded-2xl border border-[#B2B2B2] bg-white p-5">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-base font-medium leading-normal text-black">
              Sales Overview
            </h2>
            <select
              aria-label="Period"
              defaultValue="yearly"
              className="cursor-pointer bg-transparent text-sm tracking-[-0.3px] text-[#454545] outline-none"
            >
              <option value="yearly">Yearly</option>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
          <SalesChart />
        </div>

        <div className={`${cardClass} h-65.5 overflow-x-auto pt-[16.5px]`}>
          <div className="min-w-90">
            {/* Title row: same 16px side margin as the table */}
            <div className="mb-3.5 flex h-6 items-center justify-between pl-4 pr-2.75">
              <h2 className="relative top-0.5 text-base font-semibold leading-[1.2] text-black">
                Recent Orders
              </h2>
              <Link
                href={"/admin/orders"}
                className="flex items-center gap-2.5 px-1.25 text-[13px] leading-[1.2] text-black hover:underline hover:text-[#7B502E]"
              >
                View all
                <Image
                  src={"/icons/admin/viewAll.svg"}
                  alt=""
                  height={20}
                  width={20}
                  className="size-5 shrink-0"
                />
              </Link>
            </div>

            {/* Column labels: same grid as the rows */}
            <div className="mb-3.75 grid grid-cols-[1fr_1.1fr_1fr_1.15fr] gap-x-2 px-4 text-center">
              <span className={headerCell}>Order ID</span>
              <span className={headerCell}>Customer</span>
              <span className={headerCell}>Amount</span>
              <span className={headerCell}>Status</span>
            </div>

            {/* Rows: 25px high, 8px apart */}
            <div className="flex flex-col gap-2">
              {recentOrders.map((o) => (
                <div
                  key={o.id}
                  className="grid min-h-6.25 grid-cols-[1fr_1.1fr_1fr_1.15fr] items-center gap-x-2 px-4 text-center"
                >
                  <span className="text-[13px] leading-[1.2] text-black">
                    {o.id}
                  </span>
                  <span className="text-[13px] leading-[1.2] text-black">
                    {o.customer}
                  </span>
                  <span className="text-[13px] leading-[1.2] text-black">
                    {o.amount}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center justify-self-center whitespace-nowrap rounded-[20px] px-3 py-1.25 text-xs font-medium ${statusStyles[o.status]}`}
                  >
                    {o.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Low stock: 421 wide */}
      <section
        className={`${cardClass} mt-6 w-full overflow-x-auto pt-6.5 pb-4 lg:w-105.25`}
      >
        <div className="min-w-96">
          <div className="mb-5 flex items-end justify-between px-5">
            <h2 className="text-base font-semibold leading-[1.2] text-black">
              Low Stock Products
            </h2>
            <Link
              href={"/admin/products"}
              className="flex items-center gap-2.5 px-1.25 text-[13px] leading-[1.2] text-black hover:underline hover:text-[#7B502E]"
            >
              View all
              <Image
                src={"/icons/admin/viewAll.svg"}
                alt=""
                height={20}
                width={20}
                className="size-5 shrink-0"
              />
            </Link>
          </div>

          <div className="mb-2.5 grid grid-cols-[78px_78px_83px_81px] justify-center gap-x-6.5 text-center">
            <span className={headerCell}>Product</span>
            <span className={headerCell}>SKU</span>
            <span className={headerCell}>Stock</span>
            <span className={headerCell}>Status</span>
          </div>

          <div className="flex flex-col gap-2">
            {lowStock.map((p) => (
              <div
                key={p.sku}
                className="grid min-h-6.25 grid-cols-[78px_78px_83px_81px] items-center justify-center gap-x-6.5 text-center"
              >
                <span className={cell}>{p.name}</span>
                <span className={cell}>{p.sku}</span>
                <span className={cell}>{p.stock}</span>
                <span
                  className={`${pill} justify-self-start bg-[#FFD3D3] text-[#A50808]`}
                >
                  Low Stock
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
