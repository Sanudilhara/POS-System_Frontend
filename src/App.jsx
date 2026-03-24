import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layout & Context
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { SalesBilling } from './pages/SalesBilling';
import { Products } from './pages/Products';
import { Customers } from './pages/Customers';
import { Inventory } from './pages/Inventory';
import { CashRegister } from './pages/CashRegister';
import { Suppliers } from './pages/Suppliers';
import { SupplierReturn } from './pages/SupplierReturn';
import { Category } from './pages/Category';
import { BarcodePrint } from './pages/BarcodePrint';
import { Settings } from './pages/Settings';
import { Reports } from './pages/Reports';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="billing" element={<SalesBilling />} />
        <Route path="products" element={<Products />} />
        <Route path="customers" element={<Customers />} />
        <Route path="inventory/*" element={<Inventory />} />
        <Route path="cash" element={<CashRegister />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="supplier-returns" element={<SupplierReturn />} />
        <Route path="category" element={<Category />} />
        <Route path="barcode-print" element={<BarcodePrint />} />
        <Route path="settings" element={<Settings />} />
        <Route path="reports" element={<Reports />} />
        <Route path="Supplierssales" element={ Suppliers}/>
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
