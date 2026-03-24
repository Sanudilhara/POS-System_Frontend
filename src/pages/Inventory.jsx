import React, { useState } from 'react';
import { PackageSearch, FileText, ArrowRightLeft, Search, Plus, Download, X, Save, Trash2 } from 'lucide-react';

const INVENTORY_MOVEMENTS = [
  { id: 'GRN-2026-001', type: 'Goods Receipt (GRN)', ref: 'PO-9912', date: '19 Mar 2026', items: 15, value: 4500.00, user: 'Admin' },
  { id: 'ADJ-2026-042', type: 'Stock Adjustment', ref: 'Cycle Count', date: '18 Mar 2026', items: -2, value: -140.00, user: 'Manager' },
  { id: 'RET-2026-011', type: 'Supplier Return', ref: 'DEF-102', date: '15 Mar 2026', items: 5, value: -1250.00, user: 'Admin' },
];

export const Inventory = () => {
  const [activeTab, setActiveTab] = useState('movements');
  const [isGrnModalOpen, setIsGrnModalOpen] = useState(false);
  const [grnItems, setGrnItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Handlers for GRN Form
  const addGrnItem = () => {
    setGrnItems([...grnItems, { id: Date.now(), name: '', qty: 1, cost: 0, sellingPrice: 0 }]);
  };

  const updateGrnItem = (id, field, value) => {
    setGrnItems(grnItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeGrnItem = (id) => {
    setGrnItems(grnItems.filter(item => item.id !== id));
  };

  const grnTotalCost = grnItems.reduce((acc, item) => acc + (parseFloat(item.cost) || 0) * (parseInt(item.qty) || 0), 0);

  const saveGrn = () => {
    alert(`GRN Saved! Subtotal cost processed: $${grnTotalCost.toFixed(2)}`);
    setIsGrnModalOpen(false);
    setGrnItems([]);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage stock entries, GRNs, barcode printing, and stock adjustments.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-100 transition shadow-sm">
            Stock Adjustment
          </button>
          <button 
            onClick={() => setIsGrnModalOpen(true)}
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm shadow-blue-500/30 active:scale-95"
          >
            <Plus className="h-4 w-4 mr-2" />
            New GRN
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: PackageSearch, label: 'Goods Received (GRN)', value: '14 Active GRNs', desc: 'Process supplier deliveries' },
          { icon: FileText, label: 'Barcode Print', value: 'Print labels', desc: 'Generate & print product tags' },
          { icon: ArrowRightLeft, label: 'Supplier Returns', value: '3 Pending', desc: 'Manage defective items return' },
          { icon: Download, label: 'Low Stock Report', value: '12 Items', desc: 'View items needing restock' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group flex flex-col items-start text-left">
            <div className="bg-blue-50 p-3 rounded-lg w-12 h-12 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <item.icon className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-gray-900 w-full">{item.label}</h3>
            <p className="font-medium text-sm text-blue-600 mt-1 w-full">{item.value}</p>
            <p className="text-xs text-gray-500 mt-2 w-full">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        <div className="border-b border-gray-200 bg-gray-50 flex gap-6 px-4 pt-4">
          <button 
            className={`pb-3 font-semibold text-sm border-b-2 transition-colors ${activeTab === 'movements' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('movements')}
          >
            Recent Stock Movements
          </button>
          <button 
            className={`pb-3 font-semibold text-sm border-b-2 transition-colors ${activeTab === 'pending' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending Approvals
          </button>
        </div>

        <div className="p-4 flex justify-between items-center border-b">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search references or IDs..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-x-auto min-h-[300px]">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Reference</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Items / Value</th>
                <th className="px-6 py-4">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INVENTORY_MOVEMENTS.filter(m => 
                 m.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                 m.ref.toLowerCase().includes(searchTerm.toLowerCase()) || 
                 m.user.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((mov) => (
                <tr key={mov.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-blue-600 cursor-pointer hover:underline">{mov.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{mov.type}</td>
                  <td className="px-6 py-4 text-gray-600">{mov.ref}</td>
                  <td className="px-6 py-4 text-gray-600">{mov.date}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{mov.items > 0 ? `+${mov.items}` : mov.items} units</div>
                    <div className={`text-xs font-medium ${mov.value > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {mov.value > 0 ? '+' : ''}${Math.abs(mov.value).toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{mov.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Screen GRN Modal */}
      {isGrnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity p-2 sm:p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
            
            <div className="p-4 sm:p-6 border-b flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><PackageSearch className="h-6 w-6"/></div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Goods Received Note (GRN)</h2>
                  <p className="text-sm text-gray-500">Record incoming stock from suppliers</p>
                </div>
              </div>
              <button onClick={() => setIsGrnModalOpen(false)} className="text-gray-400 hover:bg-gray-200 hover:text-gray-800 p-2 rounded-full transition-colors"><X className="h-6 w-6"/></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Supplier</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                      <option>Select Supplier...</option>
                      <option>Global Tech Distributors</option>
                      <option>Premium Audio Solutions</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">PO Reference</label>
                    <input type="text" placeholder="e.g. PO-5411" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Received Date</label>
                    <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                 </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-gray-900">Received Items</h3>
                  <button onClick={addGrnItem} className="flex items-center text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                    <Plus className="h-4 w-4 mr-1"/> Add Item
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 bg-gray-50 uppercase font-semibold border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 min-w-[200px]">Product / Item Name</th>
                        <th className="px-4 py-3 w-32">Recv. QTY</th>
                        <th className="px-4 py-3 w-32">Unit Cost ($)</th>
                        <th className="px-4 py-3 w-32">Selling Price ($)</th>
                        <th className="px-4 py-3 w-32 text-right">Subtotal</th>
                        <th className="px-4 py-3 w-16 text-center">Act</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {grnItems.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-4 py-12 text-center text-gray-500">
                            No items added yet. Click "Add Item" to start logging received inventory.
                          </td>
                        </tr>
                      ) : (
                        grnItems.map((item, idx) => (
                          <tr key={item.id} className="hover:bg-gray-50/50">
                            <td className="px-4 py-3">
                              <input 
                                type="text"
                                placeholder="Scan or enter item name..."
                                value={item.name}
                                onChange={(e) => updateGrnItem(item.id, 'name', e.target.value)}
                                className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <input 
                                type="number" min="1"
                                value={item.qty}
                                onChange={(e) => updateGrnItem(item.id, 'qty', e.target.value)}
                                className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <input 
                                type="number" step="0.01" min="0" placeholder="0.00"
                                value={item.cost === 0 ? '' : item.cost}
                                onChange={(e) => updateGrnItem(item.id, 'cost', e.target.value)}
                                className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                              />
                            </td>
                            <td className="px-4 py-3 border-r">
                              <input 
                                type="number" step="0.01" min="0" placeholder="0.00"
                                value={item.sellingPrice === 0 ? '' : item.sellingPrice}
                                onChange={(e) => updateGrnItem(item.id, 'sellingPrice', e.target.value)}
                                className="w-full px-3 py-1.5 border border-gray-300 border-dashed rounded-md bg-green-50 focus:bg-white focus:ring-2 focus:ring-green-500 outline-none text-sm"
                              />
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-gray-900 align-middle">
                              ${((parseFloat(item.cost) || 0) * (parseInt(item.qty) || 0)).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-center align-middle">
                              <button onClick={() => removeGrnItem(item.id)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors"><Trash2 className="h-4 w-4"/></button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t bg-white flex flex-col sm:flex-row justify-between items-center gap-4 rounded-b-2xl">
              <div className="text-lg text-gray-600 font-medium w-full sm:w-auto text-left">
                Total Receipt Items: <span className="font-bold text-gray-900">{grnItems.reduce((acc, item) => acc + (parseInt(item.qty) || 0), 0)}</span> <br/>
                Total GRN Value: <span className="text-xl font-bold tracking-tight text-blue-600">${grnTotalCost.toFixed(2)}</span>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button onClick={() => setIsGrnModalOpen(false)} className="flex-1 sm:flex-none px-6 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">Cancel</button>
                <button 
                  onClick={saveGrn}
                  disabled={grnItems.length === 0}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-500/30 flex items-center justify-center transition-all active:scale-95"
                >
                  <Save className="h-5 w-5 mr-2" /> Submit GRN
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
