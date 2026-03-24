import React, { useState, useEffect } from 'react';
import { RefreshCw, Trash2, Box, Search, ChevronsRight, ChevronsLeft, ArrowRightLeft } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/categories';

export const Category = () => {
  const [viewMode, setViewMode] = useState('manage'); // 'manage' | 'change'
  
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    parent: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [productSearch, setProductSearch] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(API_URL);
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!formData.code || !formData.name) return;
    
    try {
      const response = await axios.post(API_URL, formData);
      setCategories([...categories, response.data]);
      setFormData({ code: '', name: '', parent: '' });
    } catch (error) {
      console.error('Error saving category:', error);
      alert(error.response?.data?.error || 'Failed to save category');
    }
  };

  const clearAllCategories = async () => {
    if (window.confirm("WARNING: Are you sure you want to permanently delete ALL categories?")) {
      try {
        await axios.delete(API_URL);
        setCategories([]);
      } catch (error) {
        console.error('Error clearing categories:', error);
        alert('Failed to clear categories');
      }
    }
  };

  const rootCategories = categories.filter(c => !c.parent);

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col bg-gray-50/50 min-h-[calc(100vh-80px)] p-4 md:p-6 pb-6 w-full">
      <div className="flex justify-between items-center mb-5 w-full">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          {viewMode === 'manage' ? 'Category Management' : 'Change Category'}
        </h2>
        
        <button 
          onClick={() => setViewMode(viewMode === 'manage' ? 'change' : 'manage')}
          className="flex items-center px-4 py-2 bg-white border border-gray-200 shadow-sm rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition active:scale-95"
        >
          <ArrowRightLeft className="w-4 h-4 mr-2 text-blue-600" />
          {viewMode === 'manage' ? 'Open Change Category' : 'Back to Category Management'}
        </button>
      </div>
      
      {viewMode === 'manage' ? (
        <div className="flex flex-col xl:flex-row gap-6 flex-1 w-full">
          {/* LEFT COLUMN - FORM */}
          <div className="w-full xl:w-[380px] shrink-0 flex flex-col">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all hover:shadow-md flex-1">
              <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3">
                 <h3 className="font-bold text-gray-800 flex items-center">
                   <Box className="w-4 h-4 mr-2 text-blue-600" /> 
                   Category Form
                 </h3>
                 <button 
                   onClick={() => setFormData({ code: '', name: '', parent: '' })}
                   className="bg-blue-600 text-white p-1.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                   title="Reset Form"
                 >
                   <RefreshCw size={14} />
                 </button>
              </div>
              
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div>
                  <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Category Code:</label>
                  <input 
                    name="code"
                    type="text"
                    required
                    value={formData.code}
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Category Name:</label>
                  <input 
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block tracking-tight text-[13px] font-semibold text-gray-700 mb-1">Parent Category:</label>
                  <select 
                    name="parent"
                    value={formData.parent}
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-gray-50/50 focus:bg-white text-gray-700"
                  >
                    <option value="">&lt; NO PARENT &gt;</option>
                    {rootCategories.map(c => (
                      <option key={c.code} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4 mt-2 border-t border-gray-100">
                  <button 
                    type="submit"
                    className="flex-1 bg-linear-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/30 active:scale-95"
                  >
                    Save Category
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({ code: '', name: '', parent: '' })}
                    className="flex-1 bg-sky-100 text-sky-700 py-2 rounded-xl font-semibold text-sm hover:bg-sky-200 transition shadow-sm active:scale-95"
                  >
                    Edit Mode
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* MIDDLE COLUMN - LIST */}
          <div className="w-full flex-1 flex flex-col min-w-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden transition-all hover:shadow-md h-[550px]">
              
              <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-b border-gray-100 bg-gray-50/50 gap-3">
                <div className="flex items-center gap-2 flex-1 w-full">
                  <span className="font-semibold text-sm text-gray-800 mr-2 whitespace-nowrap">Category List</span>
                  <div className="relative flex rounded-md max-w-sm flex-1">
                    <input 
                      type="text"
                      placeholder="Search categories..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      className="w-full px-3 py-1.5 border border-r-0 border-gray-200 rounded-l-md text-sm focus:outline-none focus:ring-0 focus:border-gray-300"
                    />
                    <button className="bg-blue-500 text-white px-3 flex items-center justify-center rounded-r-md border border-l-0 border-blue-500 hover:bg-blue-600 transition">
                      <Search className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <button 
                  onClick={clearAllCategories}
                  className="bg-rose-500 text-white p-1.5 rounded-md hover:bg-rose-600 transition shadow-sm w-8 h-8 flex items-center justify-center shrink-0"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-x-auto overflow-y-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="text-white bg-blue-600 font-medium sticky top-0 z-10">
                    <tr>
                      <th className="px-5 py-3.5 border-r border-blue-500/30">Category Code</th>
                      <th className="px-5 py-3.5 border-r border-blue-500/30">Category Name</th>
                      <th className="px-5 py-3.5">Parent Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {isLoading ? (
                      <tr>
                        <td colSpan="3" className="px-5 py-12 text-center text-gray-500 font-medium">
                          Loading categories securely from backend...
                        </td>
                      </tr>
                    ) : filteredCategories.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="px-5 py-12 text-center text-gray-500">
                          No categories found.
                        </td>
                      </tr>
                    ) : (
                      filteredCategories.map((cat, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/30 transition-colors cursor-default">
                          <td className="px-5 py-3.5 border-r border-gray-50 text-gray-600 font-mono text-xs font-semibold">{cat.code}</td>
                          <td className="px-5 py-3.5 border-r border-gray-50 font-medium text-gray-800">{cat.name}</td>
                          <td className="px-5 py-3.5 text-gray-600">
                            {cat.parent ? (
                              <span className="bg-gray-100/80 text-gray-700 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-tight">
                                {cat.parent}
                              </span>
                            ) : '-'}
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
      ) : (
        /* CHANGE CATEGORY VIEW (SPLIT LAYOUT) */
        <div className="flex flex-col xl:flex-row gap-4 flex-1 w-full bg-white border border-gray-200 rounded-sm shadow-inner p-3 min-h-[600px] overflow-hidden">
          
          {/* LEFT PANEL (Search Products) */}
          <div className="flex flex-col flex-1 border border-gray-200 bg-white min-w-[300px]">
            {/* Top Bar */}
            <div className="bg-gray-100/80 p-3 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-gray-600 shrink-0">Search Product</span>
              <input 
                type="text" 
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Product name or code..."
                className="border border-gray-300 rounded px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500 flex-1 max-w-[250px]" 
              />
            </div>
            
            {/* Table */}
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-blue-600 text-white sticky top-0">
                  <tr>
                    <th className="px-4 py-2 font-medium">Product Code</th>
                    <th className="px-4 py-2 font-medium">Product Name</th>
                    <th className="px-4 py-2 font-medium">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {/* Dummy data demonstrating structure */}
                  {[...Array(8)]
                    .map((_, i) => ({ id: `PRD-${1000 + i}`, name: `Sample Inventory Product ${i+1}` }))
                    .filter(p => p.id.toLowerCase().includes(productSearch.toLowerCase()) || p.name.toLowerCase().includes(productSearch.toLowerCase()))
                    .map((item, i) => (
                    <tr key={item.id} className="hover:bg-blue-50/30 cursor-pointer transition-colors">
                      <td className="px-4 py-2 border-r border-gray-100">{item.id}</td>
                      <td className="px-4 py-2 border-r border-gray-100 select-none">{item.name}</td>
                      <td className="px-4 py-2 text-gray-500">UNCATEGORIZED</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Bottom Button */}
            <div className="p-3 border-t border-gray-200 bg-gray-50/50 flex justify-center">
              <button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-2 rounded shadow-md shadow-blue-500/30 font-semibold text-[13px] active:scale-95 transition-all">
                Import Opening Stock
              </button>
            </div>
          </div>

          {/* MIDDLE TRANSFER BUTTONS */}
          <div className="flex xl:flex-col items-center justify-center gap-4 py-4 xl:py-0 shrink-0">
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded shadow-sm flex items-center justify-center active:scale-95 transition-transform border border-blue-700"
              title="Transfer Right"
            >
              <ChevronsRight size={22} className="xl:rotate-0 rotate-90" />
            </button>
            <button 
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded shadow-sm flex items-center justify-center active:scale-95 transition-transform border border-indigo-700"
              title="Transfer Left"
            >
              <ChevronsLeft size={22} className="xl:rotate-0 rotate-90" />
            </button>
          </div>

          {/* RIGHT PANEL (Target Category) */}
          <div className="flex flex-col flex-1 border border-gray-200 bg-white min-w-[300px]">
            {/* Top Bar */}
            <div className="bg-gray-100/80 p-3 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-gray-600 shrink-0">Category</span>
              <div className="relative flex-1 max-w-[300px]">
                <select className="appearance-none w-full border border-gray-300 rounded px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500">
                  <option value="" disabled selected>Select Target Category...</option>
                  {rootCategories.map(c => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
            
            {/* Table */}
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-blue-600 text-white sticky top-0">
                  <tr>
                    <th className="px-4 py-2 font-medium">Product Code</th>
                    <th className="px-4 py-2 font-medium">Product Name</th>
                    <th className="px-4 py-2 font-medium">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {/* Empty state representing waiting for transfer */}
                  <tr>
                    <td colSpan="3" className="px-4 py-8 text-center text-gray-400 font-medium italic bg-gray-50">
                      Select products and transfer them here...
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            {/* Bottom Button */}
            <div className="p-3 border-t border-gray-200 bg-gray-50/50 flex justify-center">
              <button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-2 rounded shadow-md shadow-blue-500/30 font-semibold text-[13px] active:scale-95 transition-all">
                Stock Adjustment
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
