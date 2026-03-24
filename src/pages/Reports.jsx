import React, { useState } from 'react';
import { BarChart3, TrendingUp, Download, Calendar, Filter, DollarSign, Package, FileText } from 'lucide-react';

export const Reports = () => {
  const [reportType, setReportType] = useState('sales');
  
  const REPORT_CARDS = [
    { id: 'sales', title: 'Sales & Revenue', desc: 'Daily/Monthly sales summaries, profits, and top products', icon: TrendingUp },
    { id: 'inventory', title: 'Inventory Levels', desc: 'Current stock, low stock warnings, and stock valuation', icon: Package },
    { id: 'tax', title: 'Tax & Compliance', desc: 'Collected taxes, liabilities, and end-of-day reports', icon: FileText }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Generate deep insights, export data, and track business health</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center text-gray-700 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition shadow-sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
          <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm shadow-blue-500/30">
            <Download className="h-4 w-4 mr-2" />
            Export Selected
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REPORT_CARDS.map(report => (
          <div 
            key={report.id}
            onClick={() => setReportType(report.id)}
            className={`p-5 rounded-2xl border cursor-pointer transition-all ${
              reportType === report.id 
                ? 'border-blue-500 bg-blue-50/50 shadow-md ring-1 ring-blue-500/50' 
                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
            }`}
          >
            <div className={`p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4 ${
               reportType === report.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-gray-100 text-gray-600'
            }`}>
              <report.icon className="h-6 w-6" />
            </div>
            <h3 className={`font-bold ${reportType === report.id ? 'text-blue-900' : 'text-gray-900'}`}>{report.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{report.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
        {/* Header toolbar for active report */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
            {reportType === 'sales' ? 'Sales Performance' : reportType === 'inventory' ? 'Inventory Valuation' : 'Tax Summaries'}
          </h2>
          <div className="flex items-center space-x-2 border border-gray-200 bg-white px-3 py-1.5 rounded-lg text-sm text-gray-600 shadow-sm content-center cursor-pointer hover:bg-gray-50">
            <Calendar className="h-4 w-4 mr-1 text-gray-400" />
            <span>Last 30 Days</span>
          </div>
        </div>

        {/* Dynamic Content Based on Report Type */}
        <div className="p-6">
          {reportType === 'sales' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-linear-to-br from-gray-900 to-gray-800 p-5 rounded-2xl text-white shadow-lg">
                  <p className="text-sm text-gray-400 font-medium">Total Gross Revenue</p>
                  <p className="text-3xl font-black mt-1">$45,230.89</p>
                  <p className="text-xs text-green-400 mt-2 font-bold tracking-wider uppercase">+14.2% vs Last Period</p>
                </div>
                <div className="border border-gray-200 p-5 rounded-2xl bg-white shadow-sm">
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-500 font-medium">Net Profit</p>
                    <span className="p-1.5 bg-green-100 text-green-700 rounded-lg"><DollarSign className="w-4 h-4"/></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-2">$28,140.50</p>
                  <p className="text-xs text-green-600 mt-2 font-bold tracking-wider uppercase">+8.5% margin</p>
                </div>
                <div className="border border-gray-200 p-5 rounded-2xl bg-white shadow-sm">
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-500 font-medium">Avg. Ticket Size</p>
                    <span className="p-1.5 bg-purple-100 text-purple-700 rounded-lg"><TrendingUp className="w-4 h-4"/></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-2">$145.20</p>
                  <p className="text-xs text-gray-500 mt-2 font-bold tracking-wider uppercase">from 311 Invoices</p>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl overflow-x-auto shadow-sm">
                <table className="w-full text-sm text-left line-clamp-2">
                  <thead className="text-xs text-gray-500 bg-gray-50 uppercase font-semibold border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-3">Top Selling Product</th>
                      <th className="px-5 py-3 text-center">Qty Sold</th>
                      <th className="px-5 py-3 text-right">Revenue Generated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50">
                      <td className="px-5 py-3 font-semibold text-gray-900">Premium Wireless Headphones</td>
                      <td className="px-5 py-3 text-center font-bold text-gray-600">142</td>
                      <td className="px-5 py-3 text-right text-blue-600 font-bold">$28,398.58</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-5 py-3 font-semibold text-gray-900">Ergonomic Gaming Mouse</td>
                      <td className="px-5 py-3 text-center font-bold text-gray-600">89</td>
                      <td className="px-5 py-3 text-right text-blue-600 font-bold">$6,229.11</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {reportType === 'inventory' && (
            <div className="flex flex-col items-center justify-center p-12 text-center text-gray-500">
              <Package className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Inventory Reporting Engine</h3>
              <p className="text-sm max-w-sm mt-2">Generate deep valuation calculations using FIFO algorithms. Ensure connection to main database.</p>
              <button className="mt-6 px-4 py-2 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition">Run Valuation</button>
            </div>
          )}

          {reportType === 'tax' && (
            <div className="flex flex-col items-center justify-center p-12 text-center text-gray-500">
              <FileText className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Tax Compliance Summaries</h3>
              <p className="text-sm max-w-sm mt-2">View collected state tax, federal tax, and daily breakdowns for filing preparation.</p>
              <button className="mt-6 px-4 py-2 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition">Generate PDF Summary</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};