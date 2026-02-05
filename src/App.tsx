import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useMemo } from 'react';
import { createAppTheme } from './theme/theme';
import { BusinessTypeProvider, useBusinessType } from './context/BusinessTypeContext';
import { ThemeModeProvider, useThemeMode } from './context/ThemeModeContext';
import LandscapeLayout from './components/layout/LandscapeLayout';
import TypeSelection from './pages/TypeSelection';
import POSMain from './pages/POSMain';
import OrderDetail from './pages/OrderDetail';
import Kitchen from './pages/Kitchen';
import Bar from './pages/Bar';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import DeliveryPartners from './pages/DeliveryPartners';
import StoreSettings from './pages/StoreSettings';
import PaymentMethods from './pages/PaymentMethods';
import TaxSettings from './pages/TaxSettings';
import UserPermissions from './pages/UserPermissions';
import PrinterSettings from './pages/PrinterSettings';
import PosCheckoutScreen from './pages/PosCheckoutScreen';
import ReceiptScreen from './pages/ReceiptScreen';
import DiscountList from './components/settings/DiscountList';
import DiscountTypeDetail from './components/settings/DiscountTypeDetail';
import AddEditDiscount from './components/settings/AddEditDiscount';

const ProtectedRoutes = () => {
  const { businessType, hasKitchen, hasBar } = useBusinessType();

  if (!businessType) {
    return <Navigate to="/select-type" replace />;
  }

  // Determine default route based on business type
  const defaultRoute = businessType === 'grocery' ? '/order/new/cashier' : '/pos';

  return (
    <Routes>
      <Route path="/" element={<LandscapeLayout />}>
        <Route index element={<Navigate to={defaultRoute} replace />} />
        <Route path="pos" element={<POSMain />} />
        <Route path="order/:id" element={<OrderDetail />} />
        <Route path="order/new/:type" element={<OrderDetail />} />
        <Route path="table/:id" element={<OrderDetail />} />
        {hasKitchen && <Route path="kitchen" element={<Kitchen />} />}
        {hasBar && <Route path="bar" element={<Bar />} />}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
        <Route path="settings/discounts" element={<DiscountList />} />
        <Route path="settings/discounts/type/:type" element={<DiscountTypeDetail />} />
        <Route path="settings/discounts/new/:type" element={<AddEditDiscount />} />
        <Route path="settings/discounts/new" element={<AddEditDiscount />} />
        <Route path="settings/discounts/edit/:id" element={<AddEditDiscount />} />
        <Route path="settings/delivery-partners" element={<DeliveryPartners />} />
        <Route path="settings/store" element={<StoreSettings />} />
        <Route path="settings/payment" element={<PaymentMethods />} />
        <Route path="settings/tax" element={<TaxSettings />} />
        <Route path="settings/users" element={<UserPermissions />} />
        <Route path="settings/printer" element={<PrinterSettings />} />
        <Route path="pos-checkout" element={<PosCheckoutScreen />} />
        <Route path="receipt" element={<ReceiptScreen />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <BusinessTypeProvider>
      <ThemeModeProvider>
        <ThemedApp />
      </ThemeModeProvider>
    </BusinessTypeProvider>
  );
}

const ThemedApp = () => {
  const { mode } = useThemeMode();
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/select-type" replace />} />
          <Route path="/select-type" element={<TypeSelection />} />
          <Route path="/*" element={<ProtectedRoutes />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
