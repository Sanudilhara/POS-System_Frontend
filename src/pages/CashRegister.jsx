import React, { useState } from 'react';
import { Wallet, ArrowDownCircle, ArrowUpCircle, History, FileText } from 'lucide-react';

export const CashRegister = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cash Register & Drawer</h1>
          <p className="text-sm text-gray-500 mt-1">Manage daily cash inflow, outflows, and float balances.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/30">
          <div className="flex items-center space-x-3 mb-6 opacity-90">
            <Wallet className="h-6 w-6" />
            <h2 className="text-lg font-medium">Current Drawer Balance</h2>
          </div>
          <p className="text-4xl font-extrabold tracking-tight">$1,450.50</p>
          <div className="mt-6 flex justify-between text-sm opacity-80 border-t border-white/20 pt-4">
            <span>Opening Float: $500.00</span>
            <span>Net Change: +$950.50</span>
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <button className="bg-white border text-left border-gray-100 p-6 rounded-2xl hover:border-green-300 hover:shadow-md transition-all shadow-sm flex flex-col items-start justify-center cursor-pointer group">
            <div className="bg-green-100 p-3 rounded-xl mb-4 text-green-600 group-hover:scale-110 transition-transform">
              <ArrowDownCircle className="h-7 w-7" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Cash In</h3>
            <p className="text-sm text-gray-500 mt-1">Add float or external cash</p>
          </button>

          <button className="bg-white border text-left border-gray-100 p-6 rounded-2xl hover:border-red-300 hover:shadow-md transition-all shadow-sm flex flex-col items-start justify-center cursor-pointer group">
            <div className="bg-red-100 p-3 rounded-xl mb-4 text-red-600 group-hover:scale-110 transition-transform">
              <ArrowUpCircle className="h-7 w-7" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Cash Out</h3>
            <p className="text-sm text-gray-500 mt-1">Petty cash, expenses, withdrawals</p>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 md:p-5 border-b flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-gray-900 text-lg flex items-center">
            <History className="h-5 w-5 mr-2 text-gray-400" />
            Drawer Sub-Ledger
          </h3>
          <button className="text-sm font-semibold text-blue-600 hover:underline flex items-center">
            <FileText className="h-4 w-4 mr-1" />
            End of Day Summary
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Reason/Reference</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { time: '08:30 AM', type: 'Cash In', label: 'Opening Float', amount: 500.00, user: 'Admin' },
                { time: '10:15 AM', type: 'Sale', label: 'INV-0012 Payment', amount: 120.50, user: 'Admin' },
                { time: '11:45 AM', type: 'Cash Out', label: 'Office Supplies', amount: -45.00, user: 'Manager' },
                { time: '01:20 PM', type: 'Sale', label: 'INV-0013 Payment', amount: 875.00, user: 'Admin' },
              ].map((entry, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-500">{entry.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      entry.type === 'Cash In' ? 'bg-blue-100 text-blue-700' : 
                      entry.type === 'Cash Out' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{entry.label}</td>
                  <td className="px-6 py-4 text-gray-500">{entry.user}</td>
                  <td className={`px-6 py-4 text-right font-bold ${entry.amount > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {entry.amount > 0 ? '+' : ''}${Math.abs(entry.amount).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
