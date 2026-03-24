import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RefreshCw, Trash2, Check, Truck, Search } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/suppliers';

export const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    contactName: '',
    phone: '',
    paymentMethod: 'Cash',
    bank: '',
    accountNumber: '',
    accountName: '',
    isActive: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setSuppliers(res.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch suppliers:', err);
      setError('Could not connect to the backend to fetch suppliers.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(API_URL, formData);
      setFormData({ 
        name: '', contactName: '', phone: '', paymentMethod: 'Cash', 
        bank: '', accountNumber: '', accountName: '', isActive: true 
      });
      fetchSuppliers();
    } catch (err) {
      console.error('Error saving supplier:', err);
      alert('Failed to save supplier.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 bg-gray-50/50 min-h-[calc(100vh-80px)] p-4 md:p-6 pb-20">
      
      {/* LEFT COLUMN - FORM */}
      <div className="w-full lg:w-1/3 xl:w-1/4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Supplier Management</h2>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md">
          <h3 className="font-bold text-gray-800 mb-5 border-b border-gray-100 pb-3 flex items-center">
            <Truck className="w-5 h-5 mr-2 text-blue-600" />
            Supplier Form
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Supplier Name:</label>
              <input 
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                type="text" 
                className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contact Person:</label>
              <input 
                name="contactName"
                value={formData.contactName}
                onChange={handleInputChange}
                type="text" 
                className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contact Number:</label>
              <input 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                type="text" 
                className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Payment Method:</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
              >
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>

            {formData.paymentMethod !== 'Cash' && (
              <div className="space-y-4 p-4 bg-gray-50/50 border border-gray-200 rounded-xl">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Bank Name:</label>
                  <input 
                    name="bank"
                    value={formData.bank}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Account Number:</label>
                  <input 
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Account Name:</label>
                  <input 
                    name="accountName"
                    value={formData.accountName}
                    onChange={handleInputChange}
                    type="text" 
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="isActive" className="ml-2 block text-sm font-medium text-gray-700 cursor-pointer">
                Is Active Account
              </label>
            </div>

            <div className="flex gap-3 pt-5 border-t border-gray-100 mt-5">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-linear-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 active:scale-[0.98]"
              >
                Save
              </button>
              <button 
                type="button"
                className="flex-1 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-50 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm focus:outline-none active:scale-[0.98]"
                onClick={() => setFormData({ name: '', contactName: '', phone: '', paymentMethod: 'Cash', bank: '', accountNumber: '', accountName: '', isActive: true })}
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN - TABLE */}
      <div className="w-full lg:w-2/3 xl:w-3/4 flex flex-col pt-2 lg:pt-13">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden transition-all hover:shadow-md">
          
          <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-white border-b border-gray-100 gap-3">
             <div className="flex-1 flex items-center justify-between w-full">
                <h3 className="font-bold text-gray-800 ml-1 shrink-0">Suppliers Directory</h3>
                <div className="relative flex-1 max-w-sm ml-4 border">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, contact, or company..." 
                    className="w-full pl-9 pr-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  />
                </div>
             </div>
            
            <div className="flex items-center space-x-2 shrink-0 mt-2 sm:mt-0">
              <button 
                onClick={fetchSuppliers}
                className="flex items-center justify-center p-1.5 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-white hover:text-blue-600 hover:border-blue-300 transition-all flex-1 sm:flex-none"
                title="Refresh List"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-x-auto">
            {error && (
              <div className="m-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}
            
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-white bg-blue-600 font-medium">
                <tr>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Supplier Name</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Contact Person</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Contact Number</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Payment Method</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Bank</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Account Number</th>
                  <th className="px-5 py-3.5 border-r border-blue-500/30">Account Name</th>
                  <th className="px-5 py-3.5 text-center">Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {loading ? (
                  <tr>
                    <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                      Loading suppliers...
                    </td>
                  </tr>
                ) : suppliers.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                      No suppliers found
                    </td>
                  </tr>
                ) : (
                  suppliers.filter(s => 
                    (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                    (s.contactName || '').toLowerCase().includes(searchTerm.toLowerCase())
                  ).map(sup => (
                    <tr key={sup.id} className="hover:bg-blue-50/30 transition-colors cursor-default">
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-800 font-medium wrap-break-word max-w-40">{sup.name}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-600">{sup.contactName || '-'}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-600">{sup.phone || '-'}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-600 font-medium">{sup.paymentMethod || 'Cash'}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-500">{sup.bank || '-'}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-500 font-mono text-xs">{sup.accountNumber || '-'}</td>
                      <td className="px-5 py-3.5 border-r border-gray-50 text-gray-500">{sup.accountName || '-'}</td>
                      <td className="px-5 py-3.5 text-center">
                        {sup.isActive ? (
                          <div className="inline-flex items-center justify-center border border-blue-200 rounded-md p-0.5 bg-blue-50 shadow-sm">
                            <Check size={14} className="text-blue-600" strokeWidth={3} />
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center border border-gray-200 rounded-md w-[18px] h-[18px] bg-gray-50 shadow-sm">
                          </div>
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
  );
};
