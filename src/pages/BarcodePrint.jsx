import React, { useState } from 'react';
import { Search, Printer, CheckSquare } from 'lucide-react';
import Barcode from 'react-barcode';

export const BarcodePrint = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Example dummy data for the table
  const [products, setProducts] = useState([
    { id: '1', code: 'PRD-001', name: 'Premium Wireless Headphones', price: 129.99, copies: 1, selected: false },
    { id: '2', code: 'PRD-002', name: 'Ergonomic Office Chair', price: 299.50, copies: 1, selected: false },
    { id: '3', code: 'PRD-003', name: 'Mechanical Keyboard (Blue Switches)', price: 89.00, copies: 2, selected: false },
    { id: '4', code: 'PRD-004', name: '4K Ultra HD Monitor - 27 Inch', price: 349.99, copies: 1, selected: false },
  ]);

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;
    setProducts(products.map(p => ({ ...p, selected: isChecked })));
  };

  const handleRowSelect = (id) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, selected: !p.selected } : p
    ));
  };

  const handleCopiesChange = (id, newCopies) => {
    const qty = parseInt(newCopies);
    setProducts(products.map(p => 
      p.id === id ? { ...p, copies: isNaN(qty) ? '' : (qty >= 0 ? qty : 0) } : p
    ));
  };

  const handlePrint = () => {
    window.print();
  };

  const selectedCount = products.filter(p => p.selected).length;

  return (
    <>
      <style>{`
        @media print {
          @page { margin: 0; size: auto; }
          body { background: white !important; margin: 0; padding: 0; }
        }
      `}</style>
      
      {/* -------------------- UI VIEW (HIDDEN IN PRINT) -------------------- */}
      <div className="flex flex-col bg-gray-50/50 min-h-[calc(100vh-80px)] p-4 md:p-6 pb-6 w-full print:hidden">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight w-full text-left">Barcode Print</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1 w-full overflow-hidden transition-all hover:shadow-md">
        
        {/* Top Search Toolbar */}
        <div className="p-5 border-b border-gray-100 flex flex-col gap-3 bg-white">
          <label className="text-sm font-semibold text-gray-700 tracking-tight">Search Product to Print:</label>
          <div className="flex w-full max-w-sm gap-2">
            <div className="relative flex-1">
              <input 
                type="text"
                placeholder="Type barcode or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3 pr-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-inner"
              />
            </div>
            <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition shadow-sm flex items-center justify-center shrink-0 w-10">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="flex-1 overflow-x-auto overflow-y-auto w-full bg-gray-50/30">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="text-white bg-blue-600 font-medium sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-5 py-3.5 border-r border-blue-500/30 w-16 text-center">
                  <input 
                    type="checkbox" 
                    onChange={handleSelectAll}
                    checked={products.length > 0 && products.every(p => p.selected)}
                    className="w-4 h-4 rounded border-white/40 bg-white/10 text-blue-800 focus:ring-blue-500/50 cursor-pointer"
                  />
                </th>
                <th className="px-5 py-3.5 border-r border-blue-500/30 w-32">Code</th>
                <th className="px-5 py-3.5 border-r border-blue-500/30">Product Name</th>
                <th className="px-5 py-3.5 border-r border-blue-500/30 w-32 text-right">Price</th>
                <th className="px-5 py-3.5 w-28 text-center">Copies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {products.map((product) => (
                <tr key={product.id} className={`transition-colors cursor-pointer ${product.selected ? 'bg-blue-50/40 hover:bg-blue-50/60' : 'hover:bg-gray-50/60'}`} onClick={() => handleRowSelect(product.id)}>
                  <td className="px-5 py-3 text-center border-r border-gray-50" onClick={e => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={product.selected}
                      onChange={() => handleRowSelect(product.id)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </td>
                  <td className="px-5 py-3 text-blue-600 font-mono text-xs font-bold tracking-wide border-r border-gray-50">{product.code}</td>
                  <td className="px-5 py-3 font-medium text-gray-800 border-r border-gray-50">{product.name}</td>
                  <td className="px-5 py-3 text-gray-700 font-semibold text-right border-r border-gray-50">${product.price.toFixed(2)}</td>
                  <td className="px-5 py-2.5 text-center" onClick={e => e.stopPropagation()}>
                    <input 
                      type="number"
                      min="0"
                      value={product.copies}
                      onChange={(e) => handleCopiesChange(product.id, e.target.value)}
                      className="w-16 px-2 py-1 text-center border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block mx-auto text-sm font-semibold"
                    />
                  </td>
                </tr>
              ))}
              {/* Empty rows filling remaining space */}
              {[...Array(6)].map((_, i) => (
                <tr key={`empty-${i}`} className="h-11 border-b border-gray-50/50 bg-white">
                   <td></td><td></td><td></td><td></td><td></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Action Footer */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-between items-center sticky bottom-0 z-20">
          <div className="text-sm font-medium text-gray-500 flex items-center">
            <CheckSquare size={16} className="text-blue-500 mr-2" />
            <span className="text-gray-700 font-bold">{selectedCount}</span> <span className="ml-1">product(s) selected</span>
          </div>
          
          <button 
            disabled={selectedCount === 0}
            onClick={handlePrint}
            className={`flex items-center px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 ${
              selectedCount > 0 
                ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/30 cursor-pointer' 
                : 'bg-gray-100 text-gray-400 shadow-none cursor-not-allowed'
            }`}
          >
            <Printer size={16} className="mr-2" strokeWidth={2.5} />
            Print Selected
          </button>
        </div>

      </div>
      </div>

      {/* -------------------- PRINT ONLY RENDER VIEW -------------------- */}
      <div className="hidden print:block p-4 w-full bg-white text-black">
        <div className="grid grid-cols-3 gap-6">
          {products
            .filter(p => p.selected && parseInt(p.copies) > 0)
            .flatMap(p => 
               Array.from({ length: parseInt(p.copies) }).map((_, i) => (
                <div key={`${p.id}-${i}`} className="flex flex-col items-center justify-center border border-dashed border-gray-400 p-4 page-break-inside-avoid">
                  <span className="font-bold text-xs mb-1 uppercase text-center break-words w-full px-2 line-clamp-2">{p.name}</span>
                  <div className="scale-90 origin-top">
                    <Barcode 
                      value={p.code} 
                      height={40} 
                      width={1.5} 
                      fontSize={13} 
                      background="transparent" 
                      lineColor="#000000" 
                      margin={0} 
                    />
                  </div>
                  <span className="mt-1 font-extrabold text-sm">${Number(p.price).toFixed(2)}</span>
                </div>
               ))
            )}
        </div>
      </div>
    </>
  );
};
