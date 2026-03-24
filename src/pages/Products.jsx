import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, RefreshCw, Trash2, Box, Check, Download, Upload, Barcode } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products';

export const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    barcode: '',
    productName: '',
    category: 'General',
    brand: 'Generic',
    genericName: '',
    unitMeasure: 'NOS',
    minStockQty: '',
    maxStockQty: '',
    expiryReminder: '',
    isService: false,
    isActive: true
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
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

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(API_URL, {
        ...formData,
        // The previous API expected 'name', so we map productName to name for backwards compatibility with the mock DB.
        name: formData.productName, 
        stock: formData.minStockQty || 0,
        status: formData.isActive ? 'Active' : 'Inactive'
      });
      setFormData({
        barcode: '', productName: '', category: 'General', brand: 'Generic', genericName: '',
        unitMeasure: 'NOS', minStockQty: '', maxStockQty: '', expiryReminder: '', isService: false, isActive: true
      });
      fetchProducts();
    } catch (err) {
      console.error('Failed to save product:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProducts = products.filter(p => 
    (p.name || p.productName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.barcode || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col bg-gray-50/50 min-h-[calc(100vh-80px)] p-4 md:p-6 pb-6 w-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight w-full text-left">Product Management</h2>
      <div className="flex flex-col lg:flex-row gap-6 flex-1 w-full">
        
        {/* LEFT COLUMN - FORM */}
        <div className="w-full lg:w-[380px] shrink-0 flex flex-col">
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all hover:shadow-md flex-1 overflow-y-auto">
            <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3">
               <h3 className="font-bold text-gray-800 flex items-center">
                 <Box className="w-4 h-4 mr-2 text-blue-600" /> 
                 Product Form
               </h3>
               <button onClick={() => setFormData({
                  barcode: '', productName: '', category: 'General', brand: 'Generic', genericName: '',
                  unitMeasure: 'NOS', minStockQty: '', maxStockQty: '', expiryReminder: '', isService: false, isActive: true
               })} className="bg-blue-600 text-white p-1.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                 <RefreshCw size={14} />
               </button>
            </div>
            
            <form onSubmit={handleCreateProduct} className="space-y-3">
              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Barcode:</label>
                <input 
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleInputChange}
                  type="text" 
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Product Name:</label>
                <input 
                  name="productName"
                  required
                  value={formData.productName}
                  onChange={handleInputChange}
                  type="text" 
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>
              
              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Category:</label>
                <select 
                  name="category" 
                  value={formData.category} 
                  onChange={handleInputChange}
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                >
                  <option value="General">General</option>
                  <option value="Audio">Audio</option>
                  <option value="Displays">Displays</option>
                </select>
              </div>

              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Brand:</label>
                <div className="flex gap-2 w-full">
                  <select 
                    name="brand" 
                    value={formData.brand} 
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  >
                    <option value="Generic">Generic</option>
                    <option value="Sony">Sony</option>
                    <option value="Logitech">Logitech</option>
                  </select>
                  <button type="button" className="bg-blue-600 text-white p-1.5 rounded-lg hover:bg-blue-700 transition shadow-sm w-9 flex items-center justify-center">
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Generic Name:</label>
                <input 
                  name="genericName"
                  value={formData.genericName}
                  onChange={handleInputChange}
                  type="text" 
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Unit measure:</label>
                <div className="flex gap-2 w-full">
                  <select 
                    name="unitMeasure" 
                    value={formData.unitMeasure} 
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  >
                    <option value="NOS">NOS</option>
                    <option value="PCS">PCS</option>
                    <option value="KG">KG</option>
                  </select>
                  <button type="button" className="bg-blue-600 text-white p-1.5 rounded-lg hover:bg-blue-700 transition shadow-sm w-9 flex items-center justify-center">
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Min Stock Qty:</label>
                  <input 
                    name="minStockQty"
                    min="0"
                    value={formData.minStockQty}
                    onChange={handleInputChange}
                    type="number" 
                    placeholder="0"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Max Stock Qty:</label>
                  <input 
                    name="maxStockQty"
                    min="0"
                    value={formData.maxStockQty}
                    onChange={handleInputChange}
                    type="number" 
                    placeholder="0"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Expiry Reminder Date (Days):</label>
                <input 
                  name="expiryReminder"
                  min="0"
                  value={formData.expiryReminder}
                  onChange={handleInputChange}
                  type="number" 
                  placeholder="0"
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isService"
                    name="isService"
                    checked={formData.isService}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded cursor-pointer"
                  />
                  <label htmlFor="isService" className="ml-2 block text-xs font-semibold text-gray-700 cursor-pointer">
                    Is Service
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded cursor-pointer"
                  />
                  <label htmlFor="isActive" className="ml-2 block text-xs font-semibold text-gray-700 cursor-pointer">
                    Is Active
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 mt-2 border-t border-gray-100">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-linear-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/30 disabled:opacity-70 active:scale-95"
                >
                  Save
                </button>
                <button 
                  type="button"
                  className="flex-1 bg-sky-200 text-sky-800 py-2 rounded-xl font-semibold text-sm hover:bg-sky-300 transition shadow-sm active:scale-95"
                  onClick={() => alert("Edit mode toggled")}
                >
                  Edit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN - TABLE & TOOLBARS */}
        <div className="w-full flex-1 flex flex-col min-w-0">
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden transition-all hover:shadow-md h-[550px]">
            
            {/* Top Toolbar matching screenshot */}
            <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-b border-gray-100 bg-gray-50/50 gap-3">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-semibold text-sm text-gray-800 mr-2 whitespace-nowrap">Product List</span>
                <div className="relative flex rounded-md max-w-sm flex-1">
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-1.5 border border-r-0 border-gray-200 rounded-l-md text-sm focus:outline-none focus:ring-0 focus:border-gray-300"
                  />
                  <button className="bg-blue-500 text-white px-3 flex items-center justify-center rounded-r-md border border-l-0 border-blue-500 hover:bg-blue-600 transition">
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <button className="bg-rose-500 text-white p-1.5 rounded-md hover:bg-rose-600 transition shadow-sm w-8 h-8 flex items-center justify-center">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-auto">
              <table className="w-full text-xs sm:text-sm text-left whitespace-nowrap">
                <thead className="text-white bg-blue-600 font-medium sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 border-r border-blue-500/30">Product Code</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Barcode</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Product Name</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Generic Name</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Unit Measure</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Reorder Point</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Category</th>
                    <th className="px-4 py-3 border-r border-blue-500/30">Brand</th>
                    <th className="px-4 py-3 text-center">Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="px-5 py-12 text-center text-gray-500">
                        Loading products...
                      </td>
                    </tr>
                  ) : filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="px-5 py-12 text-center text-gray-500">
                        No products found
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-blue-50/30 transition-colors cursor-default">
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600 font-mono text-xs">{product.id}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600">{product.barcode || '-'}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 font-medium text-gray-800 wrap-break-word max-w-xs">{product.name || product.productName}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600">{product.genericName || '-'}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600">{product.unitMeasure || 'NOS'}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-center font-medium">{product.minStockQty || '-'}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600">{product.category}</td>
                        <td className="px-4 py-2.5 border-r border-gray-50 text-gray-600">{product.brand || 'Generic'}</td>
                        <td className="px-4 py-2.5 text-center">
                          {product.status === 'Active' || product.isActive ? (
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

            {/* Bottom Toolbar */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between gap-3">
               <div>
                  <button className="flex items-center justify-center px-4 py-2 bg-blue-600 font-semibold text-white text-sm rounded-lg hover:bg-blue-700 transition shadow-sm active:scale-95">
                    <Barcode className="h-4 w-4 mr-2" />
                    Update Barcode
                  </button>
               </div>
               <div className="flex gap-2">
                  <button className="flex items-center justify-center px-6 py-2 bg-sky-500 font-semibold text-white text-sm rounded-lg hover:bg-sky-600 transition shadow-sm active:scale-95">
                    Export
                  </button>
                  <button className="flex items-center justify-center px-6 py-2 bg-blue-600 font-semibold text-white text-sm rounded-lg hover:bg-blue-700 transition shadow-sm active:scale-95">
                    Import
                  </button>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
