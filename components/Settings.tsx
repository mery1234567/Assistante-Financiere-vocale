'use client';

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Save, DollarSign, Wallet, TrendingDown } from 'lucide-react';

/**
 * Settings Component
 * Allows users to update their financial data
 */
export default function Settings() {
  const { financialData, updateFinancialData } = useApp();
  const [formData, setFormData] = useState({
    salary: financialData.salary.toString(),
    budget: financialData.budget.toString(),
    spending: financialData.spending.toString(),
  });
  const [saved, setSaved] = useState(false);

  /**
   * Handle input change
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const salary = parseFloat(formData.salary) || 0;
    const budget = parseFloat(formData.budget) || 0;
    const spending = parseFloat(formData.spending) || 0;

    updateFinancialData({
      salary: Math.max(0, salary),
      budget: Math.max(0, budget),
      spending: Math.max(0, spending),
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 sm:mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 bg-clip-text text-transparent mb-2 tracking-tight">
          Settings & Profile
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">Manage your financial information</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
        {/* Salary Input */}
        <div className="group bg-gradient-to-br from-indigo-50/80 via-blue-50/50 to-indigo-50/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-indigo-200/50 hover:shadow-xl hover:border-indigo-300/50 transition-all duration-300">
          <label htmlFor="salary" className="flex items-center gap-3 text-lg sm:text-xl font-bold text-slate-800 mb-4">
            <div className="p-2.5 sm:p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl text-white shadow-md">
              <DollarSign size={24} />
            </div>
            Monthly Salary
          </label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border-2 border-indigo-300/50 focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 text-lg sm:text-xl font-semibold bg-white shadow-inner transition-all placeholder:text-slate-400"
            placeholder="Enter your monthly salary"
            required
          />
          <p className="text-xs sm:text-sm text-slate-600 mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-500 rounded-full"></span>
            Your total monthly income before taxes
          </p>
        </div>

        {/* Budget Input */}
        <div className="group bg-gradient-to-br from-emerald-50/80 via-teal-50/50 to-emerald-50/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-emerald-200/50 hover:shadow-xl hover:border-emerald-300/50 transition-all duration-300">
          <label htmlFor="budget" className="flex items-center gap-3 text-lg sm:text-xl font-bold text-slate-800 mb-4">
            <div className="p-2.5 sm:p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl text-white shadow-md">
              <Wallet size={24} />
            </div>
            Monthly Budget
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border-2 border-emerald-300/50 focus:outline-none focus:ring-3 focus:ring-emerald-500/20 focus:border-emerald-500 text-lg sm:text-xl font-semibold bg-white shadow-inner transition-all placeholder:text-slate-400"
            placeholder="Enter your monthly budget"
            required
          />
          <p className="text-xs sm:text-sm text-slate-600 mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></span>
            The maximum amount you plan to spend this month
          </p>
        </div>

        {/* Spending Input */}
        <div className="group bg-gradient-to-br from-amber-50/80 via-orange-50/50 to-amber-50/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-amber-200/50 hover:shadow-xl hover:border-amber-300/50 transition-all duration-300">
          <label htmlFor="spending" className="flex items-center gap-3 text-lg sm:text-xl font-bold text-slate-800 mb-4">
            <div className="p-2.5 sm:p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl text-white shadow-md">
              <TrendingDown size={24} />
            </div>
            Current Spending
          </label>
          <input
            type="number"
            id="spending"
            name="spending"
            value={formData.spending}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border-2 border-amber-300/50 focus:outline-none focus:ring-3 focus:ring-amber-500/20 focus:border-amber-500 text-lg sm:text-xl font-semibold bg-white shadow-inner transition-all placeholder:text-slate-400"
            placeholder="Enter your current spending"
            required
          />
          <p className="text-xs sm:text-sm text-slate-600 mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-500 rounded-full"></span>
            The amount you've spent so far this month
          </p>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className={`w-full py-4 sm:py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white rounded-xl sm:rounded-2xl hover:from-indigo-700 hover:via-purple-700 hover:to-violet-700 transition-all font-bold text-lg sm:text-xl flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] ${
            saved ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : ''
          }`}
        >
          <Save size={24} className={saved ? 'animate-bounce' : ''} />
          {saved ? '✓ Saved Successfully!' : 'Save Changes'}
        </button>
      </form>

      {/* Current Summary */}
      <div className="mt-8 sm:mt-10 bg-gradient-to-br from-slate-50/80 to-slate-100/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200/50">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-5 sm:mb-6 flex items-center gap-2.5">
          <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-indigo-500 to-violet-600 rounded-full"></div>
          Current Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-5 sm:mb-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-md border border-indigo-200/50">
            <p className="text-xs sm:text-sm text-slate-600 mb-2 font-medium">Salary</p>
            <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
              ${financialData.salary.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-md border border-emerald-200/50">
            <p className="text-xs sm:text-sm text-slate-600 mb-2 font-medium">Budget</p>
            <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
              ${financialData.budget.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-md border border-amber-200/50">
            <p className="text-xs sm:text-sm text-slate-600 mb-2 font-medium">Spending</p>
            <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
              ${financialData.spending.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-md border border-slate-200/50">
          <p className="text-xs sm:text-sm text-slate-600 mb-2 font-medium">Remaining Budget</p>
          <p className={`text-3xl sm:text-4xl font-bold ${
            financialData.budget - financialData.spending >= 0 
              ? 'bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent' 
              : 'bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent'
          }`}>
            ${Math.abs(financialData.budget - financialData.spending).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
    </div>
  );
}

