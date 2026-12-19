
"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Users, UserPlus } from "lucide-react";
import { formatCurrency } from "@/lib/data";

type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: "Active" | "Pending" | "Inactive";
  spent: number;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCustomers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch customer data.");
        }

        const data = await response.json();

        const mappedCustomers: Customer[] = data.map(
          (user: {
            id: number;
            name: string;
            email: string;
            company: { name: string };
          }, index: number) => ({
            id: `CUS-${1001 + user.id}`,
            name: user.name,
            email: user.email,
            company: user.company.name,
            status: ["Active", "Pending", "Inactive"][index % 3] as Customer["status"],
            spent: [4820, 3650, 2180, 5940, 960, 3270, 1740, 4210, 2850, 5100][index]
          })
        );

        setCustomers(mappedCustomers);
      } catch {
        setError("Unable to load customers. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchCustomers();
  }, []);

  const filtered = useMemo(
    () =>
      customers.filter((c) => {
        const matches =
          `${c.name} ${c.email} ${c.company} ${c.id}`
            .toLowerCase()
            .includes(query.toLowerCase());

        return matches && (status === "All" || c.status === status);
      }),
    [customers, query, status]
  );

  const activeCustomers = customers.filter(
    (c) => c.status === "Active"
  ).length;

  const averageSpent = customers.length
    ? customers.reduce((total, c) => total + c.spent, 0) /
      customers.length
    : 0;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">RELATIONSHIPS</div>
          <h1>Customers</h1>
          <p>Manage and explore your customer base.</p>
        </div>

        <button
          className="button button-primary"
          onClick={() =>
            alert("This is a demo. Customer creation is not connected to a database yet.")
          }
        >
          <UserPlus size={16} /> Add customer
        </button>
      </div>

      <div className="metric-grid three-metrics compact-metrics">
        <div className="metric-card">
          <div className="metric-top">
            <span>Total customers</span>
            <Users size={18} />
          </div>
          <div className="metric-value">
            {loading ? "..." : customers.length}
          </div>
          <div className="metric-foot">
            <span>Fetched from REST API</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-top">
            <span>Active customers</span>
          </div>
          <div className="metric-value">
            {loading ? "..." : activeCustomers}
          </div>
          <div className="metric-foot">
            <span>Demo status values</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-top">
            <span>Avg. lifetime value</span>
          </div>
          <div className="metric-value">
            {loading ? "..." : formatCurrency(averageSpent)}
          </div>
          <div className="metric-foot">
            <span>Demo spending values</span>
          </div>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>All customers</h2>
            <p>{filtered.length} customer records shown</p>
          </div>
        </div>

        <div className="table-tools">
          <div className="search-input">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email or company..."
              aria-label="Search customers"
            />
          </div>

          <select
            className="select-control"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter customers by status"
          >
            <option>All</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Company</th>
                <th>Customer ID</th>
                <th>Status</th>
                <th className="align-right">Total spent</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5} className="empty-state">
                    Loading customers...
                  </td>
                </tr>
              )}

              {error && (
                <tr>
                  <td colSpan={5} className="empty-state">
                    {error}
                  </td>
                </tr>
              )}

              {!loading &&
                !error &&
                filtered.map((c, i) => (
                  <tr key={c.id}>
                    <td>
                      <div className="customer-cell">
                        <div className={`customer-avatar avatar-${i % 5}`}>
                          {c.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <strong>{c.name}</strong>
                          <small>{c.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{c.company}</td>
                    <td className="muted-cell">{c.id}</td>
                    <td>
                      <span
                        className={`status status-${c.status.toLowerCase()}`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="align-right amount">
                      {formatCurrency(c.spent)}
                    </td>
                  </tr>
                ))}

              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty-state">
                    No customers match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
