
"use client";

import {
  Download,
  FileBarChart,
  CalendarDays,
  ArrowUpRight
} from "lucide-react";

import { monthlyData, formatCurrency } from "@/lib/data";

export default function ReportsPage() {
  const reports = [
    {
      title: "Annual revenue summary",
      desc: "Revenue performance and monthly comparisons",
      date: "Dec 19, 2026",
      type: "Financial"
    },
    {
      title: "Customer overview",
      desc: "Customer activity, status and spending overview",
      date: "Dec 18, 2026",
      type: "Customers"
    },
    {
      title: "Order performance",
      desc: "Order volume and average order value",
      date: "Dec 15, 2026",
      type: "Sales"
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">INSIGHTS & EXPORTS</div>
          <h1>Reports</h1>
          <p>Review business summaries and report snapshots.</p>
        </div>

        <button
          className="button button-secondary"
          onClick={handlePrint}
        >
          <Download size={16} />
          Print page
        </button>
      </div>

      <div className="report-highlight">
        <div className="report-icon">
          <FileBarChart size={23} />
        </div>

        <div>
          <span>YEAR-TO-DATE REVENUE</span>

          <h2>
            {formatCurrency(
              monthlyData.reduce(
                (sum, month) => sum + month.revenue,
                0
              )
            )}
          </h2>

          <p>
            <ArrowUpRight size={14} />
            Based on the 2026 sample dataset
          </p>
        </div>

        <div className="report-decoration">↗</div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Available reports</h2>
            <p>Sample report catalogue for this demo workspace.</p>
          </div>
        </div>

        <div className="report-list">
          {reports.map((report) => (
            <div className="report-row" key={report.title}>
              <div className="report-file">
                <FileBarChart size={19} />
              </div>

              <div className="report-info">
                <strong>{report.title}</strong>
                <p>{report.desc}</p>

                <small>
                  <CalendarDays size={12} />
                  {report.date} · {report.type}
                </small>
              </div>

              <button
                className="icon-button"
                aria-label={`Print ${report.title}`}
                onClick={handlePrint}
              >
                <Download size={17} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <p className="demo-disclaimer">
        Note: Report records are illustrative. Export and storage
        workflows are not connected to a reporting backend.
      </p>
    </div>
  );
}
