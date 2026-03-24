import React, { useState } from 'react';
import { Search, RotateCcw, Box, Check, CheckCircle2 } from 'lucide-react';

export const SupplierReturn = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [returns, setReturns] = useState([
    { id: 'RET-001', supplier: 'Global Tech Distributors', date: '2026-03-20', items: 3, total: 450.00, status: 'Completed' },
    { id: 'RET-002', supplier: 'Premium Audio Solutions', date: '2026-03-21', items: 1, total: 120.50, status: 'Pending' }
  ]);
  
  const [formData, setFormData] = useState({
    supplier: '',
    returnDate: new Date().toISOString().split('T')[0],
    itemName: '',
    quantity: '',
    reason: '',
    totalValue: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateReturn = (e) => {
    e.preventDefault();
    const newReturn = {
      id: `RET-00${returns.length + 1}`,
      supplier: formData.supplier || 'Unknown Supplier',
      date: formData.returnDate,
      items: parseInt(formData.quantity) || 1,
      total: parseFloat(formData.totalValue) || 0,
      status: 'Pending'
    };
    setReturns([newReturn, ...returns]);
    setFormData({ supplier: '', returnDate: new Date().toISOString().split('T')[0], itemName: '', quantity: '', reason: '', totalValue: '' });
  };

  const filteredReturns = returns.filter(r => 
    r.supplier.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col bg-gray-50/50 min-h-[calc(100vh-80px)] p-4 md:p-6 pb-6 w-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight w-full text-left">Supplier Returns</h2>
      <div className="flex flex-col lg:flex-row gap-6 flex-1 w-full">
        
        {/* LEFT COLUMN - FORM */}
        <div className="w-full lg:w-[380px] shrink-0 flex flex-col">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all hover:shadow-md flex-1">
            <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3">
               <h3 className="font-bold text-gray-800 flex items-center">
                 <RotateCcw className="w-4 h-4 mr-2 text-blue-600" /> 
                 New Return
               </h3>
               <button 
                 onClick={() => setFormData({ supplier: '', returnDate: new Date().toISOString().split('T')[0], itemName: '', quantity: '', reason: '', totalValue: '' })} 
                 className="bg-sky-100 text-sky-700 px-3 py-1 text-xs font-bold rounded-lg hover:bg-sky-200 transition-colors"
                >
                 Clear
               </button>
            </div>
            
            <form onSubmit={handleCreateReturn} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Supplier:</label>
                <select 
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                >
                  <option value="">Select Supplier...</option>
                  <option value="Global Tech Distributors">Global Tech Distributors</option>
                  <option value="Premium Audio Solutions">Premium Audio Solutions</option>
                  <option value="Office Supplies Co">Office Supplies Co</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Return Date:</label>
                <input 
                  name="returnDate"
                  type="date"
                  value={formData.returnDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Item Name:</label>
                <input 
                  name="itemName"
                  type="text"
                  placeholder="Defective Item Name"
                  required
                  value={formData.itemName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Quantity:</label>
                  <input 
                    name="quantity"
                    type="number"
                    min="1"
                    placeholder="0"
                    required
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Total Value ($):</label>
                  <input 
                    name="totalValue"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    value={formData.totalValue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Reason for Return:</label>
                <textarea 
                  name="reason"
                  rows="3"
                  placeholder="e.g. Damaged during shipping"
                  value={formData.reason}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white resize-none"
                />
              </div>

              <div className="pt-4 mt-2 border-t border-gray-100">
                <button 
                  type="submit"
                  className="w-full bg-linear-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/30 active:scale-[0.98]"
                >
                  Process Return
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN - TABLE */}
        <div className="w-full flex-1 flex flex-col min-w-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden transition-all hover:shadow-md h-[550px]">
            
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-b border-gray-100 bg-gray-50/50 gap-3">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-semibold text-sm text-gray-800 mr-2 whitespace-nowrap">Returns History</span>
                <div className="relative flex rounded-md max-w-sm flex-1">
                  <input 
                    type="text"
                    placeholder="Search returns..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-white bg-blue-600 font-medium sticky top-0 z-10">
                  <tr>
                    <th className="px-5 py-3.5 border-r border-blue-500/30">Return ID</th>
                    <th className="px-5 py-3.5 border-r border-blue-500/30">Supplier</th>
                    <th className="px-5 py-3.5 border-r border-blue-500/30">Date</th>
                    <th className="px-5 py-3.5 border-r border-blue-500/30 text-center">Items</th>
                    <th className="px-5 py-3.5 border-r border-blue-500/30 text-right">Value</th>
                    <th className="px-5 py-3.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {filteredReturns.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-5 py-12 text-center text-gray-500">
                        No returns found matching your search.
                      </td>
                    </tr>
                  ) : (
                    filteredReturns.map((ret, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/30 transition-colors cursor-default group">
                        <td className="px-5 py-3.5 border-r border-gray-50 font-mono text-xs text-blue-600 font-bold">{ret.id}</td>
                        <td className="px-5 py-3.5 border-r border-gray-50 font-medium text-gray-800 wrap-break-word">{ret.supplier}</td>
                        <td className="px-5 py-3.5 border-r border-gray-50 text-gray-600 font-medium">{ret.date}</td>
                        <td className="px-5 py-3.5 border-r border-gray-50 text-center text-gray-700 font-bold">{ret.items}</td>
                        <td className="px-5 py-3.5 border-r border-gray-50 text-right text-red-600 font-bold">-${ret.total.toFixed(2)}</td>
                        <td className="px-5 py-3.5 text-center">
                          {ret.status === 'Completed' ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 shadow-sm border border-green-200">
                              <CheckCircle2 size={12} className="mr-1" /> Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 shadow-sm border border-amber-200">
                              Pending
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
