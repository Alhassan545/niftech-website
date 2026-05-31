"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Products", icon: "Package", count: 156 },
  { label: "Stock", icon: "Boxes", count: 12 },
  { label: "Suppliers", icon: "Truck", count: 18 },
  { label: "Orders", icon: "ShoppingCart", count: 7 },
  { label: "Warehouses", icon: "Warehouse" },
  { label: "Reports", icon: "FileText" },
];

const PRODUCTS = [
  { id: "PRD-001", name: "HP ProBook 450 G10", category: "Laptops", sku: "HP-PB450", stock: 24, price: "$680", status: "Active" },
  { id: "PRD-002", name: "Cisco SG350 Switch", category: "Networking", sku: "CSC-SG350", stock: 8, price: "$245", status: "Active" },
  { id: "PRD-003", name: "Canon PIXMA G3020", category: "Printers", sku: "CN-G3020", stock: 3, price: "$185", status: "Critical" },
  { id: "PRD-004", name: "Seagate 2TB External HDD", category: "Storage", sku: "SG-2TB", stock: 45, price: "$62", status: "Active" },
  { id: "PRD-005", name: "Logitech MK270 Combo", category: "Peripherals", sku: "LG-MK270", stock: 0, price: "$28", status: "Inactive" },
  { id: "PRD-006", name: "APC Back-UPS 1500VA", category: "Power", sku: "APC-1500", stock: 11, price: "$175", status: "Active" },
  { id: "PRD-007", name: "Samsung 27\" Monitor", category: "Displays", sku: "SM-M27", stock: 6, price: "$310", status: "Active" },
  { id: "PRD-008", name: "Cat6 Network Cable 50m", category: "Cabling", sku: "CAT6-50M", stock: 120, price: "$18", status: "Active" },
];

const ORDERS = [
  { id: "ORD-301", supplier: "TechWorld SL", items: 15, total: "$4,250", date: "2025-04-25", status: "Pending" },
  { id: "ORD-300", supplier: "CompuNet Ltd", items: 8, total: "$2,180", date: "2025-04-22", status: "In-Progress" },
  { id: "ORD-299", supplier: "PowerTech Africa", items: 20, total: "$3,500", date: "2025-04-18", status: "Completed" },
  { id: "ORD-298", supplier: "TechWorld SL", items: 5, total: "$1,400", date: "2025-04-15", status: "Completed" },
  { id: "ORD-297", supplier: "Digital Hub", items: 12, total: "$960", date: "2025-04-10", status: "Completed" },
];

const ACTIVITY = [
  { text: "Low stock alert: Canon PIXMA G3020 — only 3 units left", time: "1 hour ago", type: "warning" as const },
  { text: "Purchase order ORD-301 created — TechWorld SL", time: "3 hours ago", type: "info" as const },
  { text: "Stock received: 50x Cat6 cables from Digital Hub", time: "1 day ago", type: "success" as const },
  { text: "Out of stock: Logitech MK270 Combo", time: "2 days ago", type: "error" as const },
  { text: "New supplier registered: PowerTech Africa", time: "3 days ago", type: "info" as const },
];

export default function InventoryDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="StockPulse" color="from-orange-500 to-amber-600" icon="Package" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Inventory Dashboard</h2>
            <p className="text-sm text-gray-500">Stock overview and alerts</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Products" value={156} change="+8 this month" trend="up" icon="Package" color="bg-orange-50 text-orange-600" />
            <StatCard label="Low Stock Items" value={12} change="3 critical" trend="down" icon="AlertTriangle" color="bg-red-50 text-red-600" />
            <StatCard label="Pending Orders" value={2} change="$6,430 total" trend="neutral" icon="ShoppingCart" color="bg-blue-50 text-blue-600" />
            <StatCard label="Suppliers" value={18} change="+1 new" trend="up" icon="Truck" color="bg-emerald-50 text-emerald-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Monthly Stock Movement</h3>
              <MiniBarChart data={[45, 62, 38, 71, 55, 49, 68]} color="bg-orange-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY.slice(0, 4)} />
          </div>
        </div>
      )}

      {active === "Products" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Products</h2>
              <p className="text-sm text-gray-500">156 products in catalog</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">+ Add Product</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Product", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "category", label: "Category" },
              { key: "sku", label: "SKU" },
              { key: "stock", label: "Stock", render: (v) => <span className={Number(v) <= 3 ? "text-red-600 font-bold" : ""}>{String(v)}</span> },
              { key: "price", label: "Price" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={PRODUCTS}
          />
        </div>
      )}

      {active === "Orders" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Purchase Orders</h2>
              <p className="text-sm text-gray-500">Manage supplier purchase orders</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">+ New Order</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "Order ID" },
              { key: "supplier", label: "Supplier", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "items", label: "Items" },
              { key: "total", label: "Total" },
              { key: "date", label: "Date" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={ORDERS}
          />
        </div>
      )}

      {active === "Stock" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Stock Alerts</h2>
            <p className="text-sm text-gray-500">Items requiring attention — low stock and out-of-stock</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Healthy Stock" value={132} change="84.6%" trend="up" icon="Package" color="bg-green-50 text-green-600" />
            <StatCard label="Low Stock" value={12} change="Reorder needed" trend="down" icon="AlertTriangle" color="bg-amber-50 text-amber-600" />
            <StatCard label="Out of Stock" value={3} change="Action required" trend="down" icon="Package" color="bg-red-50 text-red-600" />
            <StatCard label="Overstock" value={9} change="Excess inventory" trend="neutral" icon="Boxes" color="bg-blue-50 text-blue-600" />
          </div>
          <DataTable
            title="Low & Critical Stock Items"
            columns={[
              { key: "product", label: "Product", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "sku", label: "SKU" },
              { key: "current", label: "Current Stock", render: (v) => <span className={Number(v) <= 3 ? "text-red-600 font-bold" : "text-amber-600 font-bold"}>{String(v)}</span> },
              { key: "reorder", label: "Reorder Level" },
              { key: "supplier", label: "Supplier" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { product: "Canon PIXMA G3020", sku: "CN-G3020", current: 3, reorder: 10, supplier: "TechWorld SL", status: "Critical" },
              { product: "Logitech MK270 Combo", sku: "LG-MK270", current: 0, reorder: 20, supplier: "Digital Hub", status: "Critical" },
              { product: "Samsung 27\" Monitor", sku: "SM-M27", current: 6, reorder: 10, supplier: "CompuNet Ltd", status: "Pending" },
              { product: "Cisco SG350 Switch", sku: "CSC-SG350", current: 8, reorder: 12, supplier: "TechWorld SL", status: "Pending" },
              { product: "APC Back-UPS 1500VA", sku: "APC-1500", current: 11, reorder: 15, supplier: "PowerTech Africa", status: "Pending" },
            ]}
          />
        </div>
      )}

      {active === "Suppliers" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Suppliers</h2>
              <p className="text-sm text-gray-500">18 registered suppliers</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">+ Add Supplier</button>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Supplier", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "contact", label: "Contact" },
              { key: "email", label: "Email" },
              { key: "category", label: "Category" },
              { key: "orders", label: "Total Orders" },
              { key: "rating", label: "Rating" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "TechWorld SL", contact: "Alhaji Kamara", email: "sales@techworld.sl", category: "IT Equipment", orders: 45, rating: "4.8/5", status: "Active" },
              { name: "CompuNet Ltd", contact: "James Fofanah", email: "info@compunet.sl", category: "Networking", orders: 32, rating: "4.5/5", status: "Active" },
              { name: "PowerTech Africa", contact: "Samuel Johnson", email: "orders@powertech.africa", category: "Power & UPS", orders: 18, rating: "4.6/5", status: "Active" },
              { name: "Digital Hub", contact: "Mrs. Bangura", email: "supply@digitalhub.sl", category: "Peripherals", orders: 28, rating: "4.2/5", status: "Active" },
              { name: "NetPro Solutions", contact: "Patrick Cole", email: "info@netpro.sl", category: "Cabling", orders: 15, rating: "4.0/5", status: "Active" },
              { name: "PrintZone SL", contact: "Fatmata Sesay", email: "sales@printzone.sl", category: "Printers", orders: 12, rating: "3.8/5", status: "Inactive" },
            ]}
          />
        </div>
      )}

      {active === "Warehouses" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Warehouses</h2>
            <p className="text-sm text-gray-500">Storage locations and capacity</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Main Warehouse — Freetown", location: "Hill Station", capacity: "85%", items: 1240, manager: "Mr. Koroma" },
              { name: "Tech Storage Unit", location: "Wilkinson Road", capacity: "62%", items: 480, manager: "Mrs. Bangura" },
              { name: "Distribution Center", location: "Kissy Dock Yard", capacity: "41%", items: 320, manager: "Mr. Williams" },
            ].map((w) => (
              <div key={w.name} className="bg-white rounded-xl border border-gray-200 p-5">
                <h4 className="text-sm font-bold text-navy-900 mb-1">{w.name}</h4>
                <p className="text-xs text-gray-500 mb-3">{w.location}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs"><span className="text-gray-500">Capacity</span><span className="font-semibold text-navy-900">{w.capacity}</span></div>
                  <div className="w-full h-2 rounded-full bg-gray-100"><div className="h-full rounded-full bg-orange-500" style={{ width: w.capacity }} /></div>
                  <div className="flex justify-between text-xs"><span className="text-gray-500">Items</span><span className="font-medium">{w.items}</span></div>
                  <div className="flex justify-between text-xs"><span className="text-gray-500">Manager</span><span className="font-medium">{w.manager}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {active === "Reports" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Inventory Reports</h2>
            <p className="text-sm text-gray-500">Generate and download reports</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Stock Valuation Report", desc: "Total value of current inventory across all warehouses", date: "Generated Apr 28" },
              { title: "Movement Report", desc: "Inbound and outbound stock movements for the month", date: "Generated Apr 27" },
              { title: "Supplier Performance", desc: "Delivery times, quality ratings, and order accuracy", date: "Generated Apr 25" },
              { title: "Reorder Report", desc: "Items below reorder level requiring purchase orders", date: "Generated Apr 24" },
              { title: "Aging Inventory", desc: "Stock items with slow turnover or nearing expiry", date: "Generated Apr 22" },
              { title: "Category Breakdown", desc: "Inventory distribution by product category", date: "Generated Apr 20" },
            ].map((r) => (
              <div key={r.title} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <h4 className="text-sm font-bold text-navy-900 mb-1">{r.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{r.desc}</p>
                <span className="text-[10px] text-gray-400">{r.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DemoShell>
  );
}
