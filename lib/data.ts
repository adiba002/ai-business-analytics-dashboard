export const monthlyData = [
  { month: "Jan", revenue: 18500, orders: 240 },
  { month: "Feb", revenue: 21300, orders: 278 },
  { month: "Mar", revenue: 19800, orders: 260 },
  { month: "Apr", revenue: 24600, orders: 315 },
  { month: "May", revenue: 28100, orders: 352 },
  { month: "Jun", revenue: 26700, orders: 338 },
  { month: "Jul", revenue: 31200, orders: 390 },
  { month: "Aug", revenue: 33800, orders: 421 },
  { month: "Sep", revenue: 32600, orders: 405 },
  { month: "Oct", revenue: 37100, orders: 468 },
  { month: "Nov", revenue: 40200, orders: 502 },
  { month: "Dec", revenue: 43800, orders: 548 }
];

export const customers = [
  { id: "CUS-1001", name: "Olivia Rhye", email: "olivia@example.com", company: "Bright Labs", status: "Active", spent: 4820 },
  { id: "CUS-1002", name: "Phoenix Baker", email: "phoenix@example.com", company: "Northstar", status: "Active", spent: 3650 },
  { id: "CUS-1003", name: "Lana Steiner", email: "lana@example.com", company: "Cloudline", status: "Pending", spent: 2180 },
  { id: "CUS-1004", name: "Demi Wilkinson", email: "demi@example.com", company: "Vertex Studio", status: "Active", spent: 5940 },
  { id: "CUS-1005", name: "Candice Wu", email: "candice@example.com", company: "Orbit Works", status: "Inactive", spent: 960 },
  { id: "CUS-1006", name: "Natali Craig", email: "natali@example.com", company: "Acme Co.", status: "Active", spent: 3270 },
  { id: "CUS-1007", name: "Drew Cano", email: "drew@example.com", company: "Sisyphus", status: "Pending", spent: 1740 },
  { id: "CUS-1008", name: "Orlando Diggs", email: "orlando@example.com", company: "Catalog", status: "Active", spent: 4210 }
];

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
