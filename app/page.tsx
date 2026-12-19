import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, Download, Users, ShoppingCart, Wallet, Activity, Sparkles, ArrowRight, MoreHorizontal } from "lucide-react";
import { RevenueChart, OrdersChart } from "@/components/charts";
import { customers, formatCurrency, monthlyData } from "@/lib/data";

function MetricCard({ title, value, change, positive, icon: Icon, note }: any) {
  return <div className="metric-card">
    <div className="metric-top"><span>{title}</span><div className="metric-icon"><Icon size={18} /></div></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot"><span className={`change ${positive ? "positive" : "negative"}`}>{positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span><span>{note}</span></div>
  </div>;
}

export default function HomePage() {
  const latest = monthlyData[11];
  return <div className="page">
    <div className="page-heading">
      <div><div className="eyebrow">SATURDAY, DECEMBER 19, 2026</div><h1>Good evening, Alex <span className="wave">✦</span></h1><p>Here&apos;s what&apos;s happening with your business today.</p></div>
      <button className="button button-secondary"><Download size={16} /> Export report</button>
    </div>
    <div className="metric-grid">
      <MetricCard title="Total revenue" value={formatCurrency(438000)} change="12.8%" positive note="vs. last month" icon={Wallet} />
      <MetricCard title="Total orders" value="4,862" change="8.2%" positive note="vs. last month" icon={ShoppingCart} />
      <MetricCard title="Customers" value="2,486" change="4.6%" positive note="vs. last month" icon={Users} />
      <MetricCard title="Conversion rate" value="3.62%" change="0.8%" positive note="vs. last month" icon={Activity} />
    </div>
    <div className="content-grid dashboard-grid">
      <section className="panel revenue-panel">
        <div className="panel-heading"><div><h2>Revenue overview</h2><p>Track your revenue performance over time</p></div><select className="select-control" defaultValue="12"><option value="12">Last 12 months</option><option value="6">Last 6 months</option></select></div>
        <div className="chart-legend"><span><i className="legend-dot purple" /> Revenue</span><strong>{formatCurrency(latest.revenue * 10)}</strong><span className="change positive"><ArrowUpRight size={14} /> 12.8%</span></div>
        <RevenueChart />
      </section>
      <section className="panel orders-panel">
        <div className="panel-heading"><div><h2>Order volume</h2><p>Orders over the last 6 months</p></div><button className="icon-button"><MoreHorizontal size={19} /></button></div>
        <div className="orders-total">2,742 <span className="change positive"><ArrowUpRight size={14} /> 9.4%</span></div>
        <OrdersChart />
      </section>
    </div>
    <div className="content-grid lower-grid">
      <section className="panel">
        <div className="panel-heading"><div><h2>Recent customers</h2><p>Your latest customer activity</p></div><Link className="text-link" href="/customers">View all <ArrowRight size={14} /></Link></div>
        <div className="table-scroll"><table><thead><tr><th>Customer</th><th>Company</th><th>Status</th><th className="align-right">Spent</th></tr></thead><tbody>
          {customers.slice(0, 5).map((c, i) => <tr key={c.id}><td><div className="customer-cell"><div className={`customer-avatar avatar-${i}`}>{c.name.split(" ").map(n => n[0]).join("")}</div><div><strong>{c.name}</strong><small>{c.email}</small></div></div></td><td>{c.company}</td><td><span className={`status status-${c.status.toLowerCase()}`}>{c.status}</span></td><td className="align-right amount">{formatCurrency(c.spent)}</td></tr>)}
        </tbody></table></div>
      </section>
      <section className="panel insight-panel">
        <div className="ai-heading"><div className="ai-spark"><Sparkles size={18} /></div><span>AI BUSINESS INSIGHT</span><span className="live-dot" /></div>
        <h2>Your revenue is trending upward</h2>
        <p>Revenue has increased steadily through the year, with December showing the strongest monthly performance in this sample dataset.</p>
        <div className="insight-stat"><span>December revenue</span><strong>{formatCurrency(latest.revenue)}</strong></div>
        <Link href="/assistant" className="button button-primary full-button">Explore with AI <ArrowRight size={16} /></Link>
        <small className="demo-note">Illustrative insight based on sample data.</small>
      </section>
    </div>
  </div>;
}
