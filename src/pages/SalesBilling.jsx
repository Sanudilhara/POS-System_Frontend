import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Tag, ArrowLeftRight, Clock, PauseCircle, PlayCircle, X, ShoppingCart } from 'lucide-react';

const DUMMY_PRODUCTS = [
  { id: 1, name: 'Premium Wireless Headphones', price: 199.99, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Headphones' },
  { id: 2, name: 'Mechanical Keyboard (Blue)', price: 129.50, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Keyboard' },
  { id: 3, name: 'Ergonomic Gaming Mouse', price: 69.99, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Mouse' },
  { id: 4, name: '27" 4K Monitor IPS', price: 349.00, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Monitor' },
  { id: 5, name: 'USB-C Hub Pro', price: 45.00, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Hub' },
  { id: 6, name: 'Webcam 1080p AI', price: 89.90, image: 'https://placehold.co/100x100/e2e8f0/475569?text=Webcam' },
];

export const SalesBilling = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sales Features State
  const [discount, setDiscount] = useState({ type: 'fixed', value: 0 }); // type: 'fixed' or 'percent'
  const [advancePayment, setAdvancePayment] = useState(0);
  const [isReturnMode, setIsReturnMode] = useState(false);
  
  // Hold Invoices
  const [heldInvoices, setHeldInvoices] = useState([]);
  
  // Modals
  const [activeModal, setActiveModal] = useState(null); // 'discount', 'advance', 'holds'

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.1; // 10% tax example for now
  
  // In return mode, totals become negative conceptually, but typically we just handle math safely.
  // For simplicity, returns will use negative quantities in cart if we mark them explicitly, or we treat the whole cart as negative.
  const sign = isReturnMode ? -1 : 1;
  const rawTotal = subtotal + tax;
  
  const discountAmount = discount.type === 'percent' 
    ? (rawTotal * (discount.value / 100)) 
    : discount.value;
    
  const total = rawTotal - discountAmount;
  const grandTotalDue = total - advancePayment;

  // Actions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const holdInvoice = () => {
    if (cart.length === 0) return;
    const newHold = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      cart,
      discount,
      advancePayment,
      isReturnMode
    };
    setHeldInvoices([...heldInvoices, newHold]);
    resetCart();
  };

  const resumeInvoice = (holdId) => {
    const hold = heldInvoices.find(h => h.id === holdId);
    if (!hold) return;
    
    // Warn if current cart not empty? For demo, we just overwrite or push to current
    setCart(hold.cart);
    setDiscount(hold.discount);
    setAdvancePayment(hold.advancePayment);
    setIsReturnMode(hold.isReturnMode);
    
    // remove from holds
    setHeldInvoices(heldInvoices.filter(h => h.id !== holdId));
    setActiveModal(null);
  };

  const resetCart = () => {
    setCart([]);
    setDiscount({ type: 'fixed', value: 0 });
    setAdvancePayment(0);
    setIsReturnMode(false);
  };

  const filteredProducts = DUMMY_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col min-h-0 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-lg">Product Catalog</h2>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsReturnMode(!isReturnMode)}
                className={`flex items-center text-sm font-semibold px-3 py-1.5 rounded-lg border transition ${isReturnMode ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
              >
                <ArrowLeftRight className="h-4 w-4 mr-1.5" />
                {isReturnMode ? 'Return Mode Active' : 'Normal Sale'}
              </button>
              <button 
                onClick={() => setActiveModal('holds')}
                className="flex items-center text-sm font-semibold px-3 py-1.5 rounded-lg border bg-white border-blue-200 text-blue-600 hover:bg-blue-50 transition relative"
              >
                <Clock className="h-4 w-4 mr-1.5" />
                Hold Invoices
                {heldInvoices.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {heldInvoices.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-800 placeholder-gray-400"
              placeholder="Scan barcode or search products..."
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className={`bg-white rounded-xl border p-3 cursor-pointer hover:shadow-md transition-all group flex flex-col active:scale-95 ${isReturnMode ? 'hover:border-red-400' : 'hover:border-blue-400 border-gray-200'}`}
              >
                <div className="aspect-square rounded-lg bg-gray-100 mb-3 overflow-hidden shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <h3 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2" title={product.name}>{product.name}</h3>
                  <div className={`mt-2 font-bold ${isReturnMode ? 'text-red-500' : 'text-blue-600'}`}>
                    {isReturnMode ? '-' : ''}${product.price.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart / Billing Sidebar */}
      <div className="w-full lg:w-[400px] xl:w-[450px] flex flex-col min-h-0 bg-white rounded-2xl border border-gray-100 shadow-lg lg:shadow-sm overflow-hidden shrink-0">
        <div className={`p-4 border-b flex justify-between items-center ${isReturnMode ? 'bg-red-50' : 'bg-gray-50/50'}`}>
          <div className="flex items-center space-x-2">
            <h2 className={`font-bold text-lg ${isReturnMode ? 'text-red-700' : 'text-gray-900'}`}>
              {isReturnMode ? 'Return Cart' : 'Current Order'}
            </h2>
          </div>
          <button 
            className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors"
            onClick={resetCart}
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <ShoppingCart className="h-16 w-16 opacity-20" />
              <p className="font-medium">No items scanned</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 p-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 hover:shadow-sm transition-all group">
                  <div className="h-16 w-16 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                    <img src={item.image} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-sm text-gray-800 leading-tight pr-2">{item.name}</span>
                      <span className={`font-bold whitespace-nowrap ${isReturnMode ? 'text-red-600' : 'text-gray-900'}`}>
                        {isReturnMode ? '-' : ''}${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="text-gray-500 text-sm">${item.price.toFixed(2)} / ea</div>
                      <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                        <button 
                          onClick={() => updateQty(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center bg-white border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition shadow-sm"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition shadow-sm"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t bg-white p-4 space-y-4 z-10 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
          {/* Action Row: Disounts, Advance */}
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => setActiveModal('discount')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center"
            >
              <Tag className="h-4 w-4 mr-2 text-blue-500" />
              Apply Discount
            </button>
            <button 
              onClick={() => setActiveModal('advance')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center"
            >
              <CreditCard className="h-4 w-4 mr-2 text-indigo-500" />
              Advance Pay
            </button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900">{sign < 0 ? '-' : ''}${subtotal.toFixed(2)}</span>
            </div>
            
            {discountAmount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount applied</span>
                <span className="font-bold">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between text-gray-500">
              <span>Tax (10%)</span>
              <span className="font-medium text-gray-900">{sign < 0 ? '-' : ''}${tax.toFixed(2)}</span>
            </div>

            {advancePayment > 0 && (
              <div className="flex justify-between text-indigo-600">
                <span>Advance Paid</span>
                <span className="font-bold">-${advancePayment.toFixed(2)}</span>
              </div>
            )}
            
            <div className="pt-3 border-t flex justify-between items-end mt-2">
              <span className="text-gray-900 font-bold">{isReturnMode ? 'Refund Due' : 'Total Due'}</span>
              <span className={`text-3xl font-black tracking-tight ${isReturnMode ? 'text-red-600' : 'text-blue-600'}`}>
                {sign < 0 ? '-' : ''}${Math.max(0, grandTotalDue).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button 
              disabled={cart.length === 0}
              className="px-4 py-3 bg-blue-50 text-blue-700 font-bold rounded-xl flex items-center justify-center shadow-sm hover:bg-blue-100 transition border border-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Card
            </button>
            <button 
              disabled={cart.length === 0}
              className={`px-4 py-3 text-white font-bold rounded-xl flex items-center justify-center shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed ${isReturnMode ? 'bg-red-600 hover:bg-red-700 shadow-red-600/20' : 'bg-green-600 hover:bg-green-700 shadow-green-600/20'}`}
            >
              <Banknote className="h-5 w-5 mr-2" />
              Cash
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-3 pb-safe">
             <button 
               onClick={holdInvoice}
               className="px-4 py-2 border border-gray-200 text-gray-700 font-semibold rounded-lg text-sm flex justify-center items-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" 
               disabled={cart.length === 0}
             >
               <PauseCircle className="h-4 w-4 mr-2" />
               Hold Invoice
             </button>
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* Discount Modal */}
      {activeModal === 'discount' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm shadow-xl transition-opacity">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden flex flex-col p-6 shadow-2xl relative">
            <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"><X className="h-5 w-5"/></button>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Apply Discount</h3>
            <div className="flex gap-2 mb-4">
              <button onClick={() => setDiscount({...discount, type: 'percent'})} className={`flex-1 py-2 text-sm font-semibold rounded-lg border ${discount.type==='percent' ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>% Percentage</button>
              <button onClick={() => setDiscount({...discount, type: 'fixed'})} className={`flex-1 py-2 text-sm font-semibold rounded-lg border ${discount.type==='fixed' ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>$ Amount</button>
            </div>
            <input 
              type="number"
              value={discount.value}
              onChange={(e) => setDiscount({...discount, value: parseFloat(e.target.value) || 0})}
              className="w-full text-center text-3xl font-bold py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 mb-6 border-b-4 placeholder-gray-300" 
              placeholder="0.00"
            />
            <button onClick={() => setActiveModal(null)} className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 shadow-md">Apply Discount</button>
          </div>
        </div>
      )}

      {/* Advance Payment Modal */}
      {activeModal === 'advance' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm shadow-xl transition-opacity">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl relative">
            <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"><X className="h-5 w-5"/></button>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Advance Payment</h3>
            <p className="text-sm text-gray-500 mb-4">Record a partial payment from the customer before completing the final invoice.</p>
            <input 
              type="number"
              value={advancePayment}
              onChange={(e) => setAdvancePayment(parseFloat(e.target.value) || 0)}
              className="w-full text-center text-3xl font-bold py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500 mb-6 border-b-4 placeholder-gray-300 text-indigo-600" 
              placeholder="0.00"
            />
            <button onClick={() => setActiveModal(null)} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 shadow-md">Save Advance Record</button>
          </div>
        </div>
      )}

      {/* Hold Invoices Modal */}
      {activeModal === 'holds' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm shadow-xl transition-opacity">
          <div className="bg-gray-50 rounded-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh] shadow-2xl">
            <div className="p-4 border-b bg-white flex justify-between items-center rounded-t-2xl">
              <h3 className="text-lg font-bold text-gray-900">Held Invoices</h3>
              <button onClick={() => setActiveModal(null)} className="text-gray-400 hover:text-gray-900"><X className="h-6 w-6"/></button>
            </div>
            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              {heldInvoices.length === 0 ? (
                <div className="text-center text-gray-500 py-8 font-medium">No held invoices found.</div>
              ) : (
                heldInvoices.map((hold) => (
                  <div key={hold.id} className="bg-white border text-left border-gray-200 p-4 rounded-xl flex justify-between items-center hover:border-blue-300 shadow-sm">
                    <div>
                      <h4 className="font-bold text-gray-900 flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" />
                        Save Time: {hold.time}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">{hold.cart.length} unique items</p>
                      {hold.isReturnMode && <span className="inline-block mt-1 bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded font-bold">Return Order</span>}
                    </div>
                    <button 
                      onClick={() => resumeInvoice(hold.id)}
                      className="px-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-colors flex items-center"
                    >
                      <PlayCircle className="w-4 h-4 mr-1"/>
                      Resume
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
