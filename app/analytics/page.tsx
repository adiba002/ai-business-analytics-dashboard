import { RevenueChart, OrdersChart } from "@/components/charts";
import { monthlyData, formatCurrency } from "@/lib/data";
import { ArrowUpRight, TrendingUp, ShoppingBag, Target } from "lucide-react";

export default function AnalyticsPage() {
  return <div className="page">
    <div className="page-heading"><div><div className="eyebrow">PERFORMANCE</div><h1>Analytics</h1><p>Understand your business performance at a glance.</p></div><span className="date-chip">Jan – Dec 2026</span></div>
    <div className="metric-grid three-metrics">
      <div className="metric-card"><div className="metric-top"><span>Annual revenue</span><div className="metric-icon"><TrendingUp size={18}/></div></div><div className="metric-value">{formatCurrency(365700)}</div><div className="metric-foot"><span className="change positive"><ArrowUpRight size={14}/> 18.4%</span><span>year over year</span></div></div>
      <div className="metric-card"><div className="metric-top"><span>Total orders</span><div className="metric-icon"><ShoppingBag size={18}/></div></div><div className="metric-value">4,517</div><div className="metric-foot"><span className="change positive"><ArrowUpRight size={14}/> 11.2%</span><span>year over year</span></div></div>
      <div className="metric-card"><div className="metric-top"><span>Avg. order value</span><div className="metric-icon"><Target size={18}/></div></div><div className="metric-value">{formatCurrency(810)}</div><div className="metric-foot"><span className="change positive"><ArrowUpRight size={14}/> 6.1%</span><span>year over year</span></div></div>
    </div>
    <section className="panel chart-page-panel"><div className="panel-heading"><div><h2>Revenue trend</h2><p>Monthly revenue in INR</p></div><span className="chart-tag">2026</span></div><div className="large-chart"><RevenueChart/></div></section>
    <section className="panel chart-page-panel"><div className="panel-heading"><div><h2>Orders by month</h2><p>Monthly order volume</p></div></div><div className="large-chart"><OrdersChart/></div></section>
    <section className="panel"><div className="panel-heading"><div><h2>Monthly breakdown</h2><p>Sample revenue and order figures</p></div></div><div className="table-scroll"><table><thead><tr><th>Month</th><th>Revenue</th><th>Orders</th><th>Avg. order value</th></tr></thead><tbody>{monthlyData.map(m=><tr key={m.month}><td><strong>{m.month} 2026</strong></td><td className="amount">{formatCurrency(m.revenue)}</td><td>{m.orders}</td><td>{formatCurrency(m.revenue/m.orders)}</td></tr>)}</tbody></table></div></section>
  </div>;
}
