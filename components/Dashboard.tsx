'use client';

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import {
  DollarSign, TrendingDown, Wallet,
  ArrowUpRight, ArrowDownLeft, Save
} from 'lucide-react';

export default function Dashboard() {
  const { financialData, updateFinancialData } = useApp();
  const [formData, setFormData] = useState({
    salary: financialData.salary.toString(),
    budget: financialData.budget.toString(),
    spending: financialData.spending.toString(),
  });
  const [saved, setSaved] = useState(false);

  const { salary, budget, spending } = financialData;
  const remaining = budget - spending;
  const savings = salary - spending;
  const budgetUsage = budget > 0 ? (spending / budget) * 100 : 0;
  const savingsRate = salary > 0 ? (savings / salary) * 100 : 0;

  const budgetData = [
    { name: 'Budget', amount: budget },
    { name: 'Spending', amount: spending },
    { name: 'Remaining', amount: Math.max(0, remaining) },
  ];

  const spendingBreakdown = [
    { name: 'Needs', value: spending * 0.5, color: '#6366f1' },
    { name: 'Wants', value: spending * 0.3, color: '#0ea5e9' },
    { name: 'Savings', value: savings, color: '#10b981' },
  ];

  const monthlyTrend = [
    { month: 'Jan', budget, spending: spending * 0.8 },
    { month: 'Feb', budget, spending: spending * 0.9 },
    { month: 'Mar', budget, spending },
    { month: 'Apr', budget, spending: spending * 1.1 },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateFinancialData({
      salary: Math.max(0, parseFloat(formData.salary) || 0),
      budget: Math.max(0, parseFloat(formData.budget) || 0),
      spending: Math.max(0, parseFloat(formData.spending) || 0),
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="container-fluid px-3 px-md-4 py-4">
      {/* Header */}
      <header className="mb-5">
        <h2 className="display-5 fw-bold mb-2" style={{ 
          background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Financial Overview
        </h2>
        <p className="text-muted fs-5">
          Track, analyze, and manage your monthly finances
        </p>
      </header>

      {/* Metrics */}
      <div className="row g-4 mb-5">
        <div className="col-12 col-sm-6 col-lg-3">
          <MetricCard icon={<DollarSign size={24} />} label="Salary" value={`$${salary.toLocaleString()}`} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <MetricCard icon={<Wallet size={24} />} label="Budget" value={`$${budget.toLocaleString()}`} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <MetricCard icon={<TrendingDown size={24} />} label="Spending" value={`$${spending.toLocaleString()}`} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <MetricCard
            icon={remaining >= 0 ? <ArrowUpRight size={24} /> : <ArrowDownLeft size={24} />}
            label="Remaining"
            value={`$${Math.abs(remaining).toLocaleString()}`}
            danger={remaining < 0}
          />
        </div>
      </div>

      {/* Charts */}
      <div className="row g-4 mb-5">
        <div className="col-12 col-lg-6">
          <ChartCard title="Budget Overview">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="col-12 col-lg-6">
          <ChartCard title="Spending Breakdown">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={spendingBreakdown} dataKey="value" outerRadius={90}>
                  {spendingBreakdown.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="mb-5">
        <ChartCard title="Monthly Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="budget" stroke="#6366f1" strokeWidth={2} dot={false} />
              <Line dataKey="spending" stroke="#f97316" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Settings */}
      <section className="border-top pt-5 mt-5">
        <h3 className="h2 fw-semibold mb-4">Update Financial Data</h3>

        <form onSubmit={handleSubmit} className="row g-4">
          <div className="col-12">
            <Input label="Salary" name="salary" value={formData.salary} onChange={handleChange} />
          </div>
          <div className="col-12">
            <Input label="Budget" name="budget" value={formData.budget} onChange={handleChange} />
          </div>
          <div className="col-12">
            <Input label="Spending" name="spending" value={formData.spending} onChange={handleChange} />
          </div>

          <div className="col-12">
            <button
              type="submit"
              className={`btn btn-lg w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold ${
                saved ? 'btn-success' : 'btn-primary'
              }`}
              style={!saved ? {
                background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                border: 'none'
              } : {}}
            >
              <Save size={20} className={saved ? 'animate-bounce' : ''} />
              {saved ? 'Saved' : 'Save Changes'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

/* ---------- UI Helpers ---------- */

function MetricCard({ icon, label, value, danger = false }: any) {
  return (
    <div className={`card h-100 shadow-sm border-0 ${danger ? 'border-danger' : ''}`} style={{
      borderRadius: '1rem',
      transition: 'all 0.3s ease',
      border: danger ? '2px solid #dc3545' : '1px solid #e9ecef'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
    }}>
      <div className="card-body">
        <div className={`d-inline-flex rounded p-3 mb-3 ${danger ? 'bg-danger bg-opacity-10 text-danger' : 'bg-primary bg-opacity-10 text-primary'}`} style={{ borderRadius: '0.75rem' }}>
          {icon}
        </div>
        <p className="text-muted small mb-2">{label}</p>
        <p className="h3 fw-semibold mb-0 text-dark">{value}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: any) {
  return (
    <div className="card shadow-sm border-0 h-100" style={{ borderRadius: '1rem', border: '1px solid #e9ecef' }}>
      <div className="card-body">
        <h4 className="h5 fw-semibold mb-4 text-dark">{title}</h4>
        {children}
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="mb-3">
      <label className="form-label fw-medium text-secondary">{label}</label>
      <input
        {...props}
        type="number"
        className="form-control form-control-lg"
        style={{
          borderRadius: '0.75rem',
          border: '1px solid #ced4da',
          fontSize: '1.125rem'
        }}
      />
    </div>
  );
}
