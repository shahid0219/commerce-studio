import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import StorefrontHome from './pages/storefront/StorefrontHome'
import ProductSearch from './pages/storefront/ProductSearch'
import ProductDetail from './pages/storefront/ProductDetail'
import ShoppingBag from './pages/storefront/ShoppingBag'
import Checkout from './pages/storefront/Checkout'
import OrderHistory from './pages/storefront/OrderHistory'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminInventory from './pages/admin/AdminInventory'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminCategories from './pages/admin/AdminCategories'
import AdminDiscounts from './pages/admin/AdminDiscounts'

import CustomizationStudio from './pages/studio/CustomizationStudio'

import MobileHome from './pages/mobile/MobileHome'
import MobileSearch from './pages/mobile/MobileSearch'
import MobileProduct from './pages/mobile/MobileProduct'
import MobileBag from './pages/mobile/MobileBag'
import MobileCheckout from './pages/mobile/MobileCheckout'
import MobileOrders from './pages/mobile/MobileOrders'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<StorefrontHome />} />
        <Route path="/search" element={<ProductSearch />} />
        <Route path="/product" element={<ProductDetail />} />
        <Route path="/bag" element={<ShoppingBag />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<OrderHistory />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/discounts" element={<AdminDiscounts />} />

        <Route path="/studio" element={<CustomizationStudio />} />

        <Route path="/mobile" element={<MobileHome />} />
        <Route path="/mobile/search" element={<MobileSearch />} />
        <Route path="/mobile/product" element={<MobileProduct />} />
        <Route path="/mobile/bag" element={<MobileBag />} />
        <Route path="/mobile/checkout" element={<MobileCheckout />} />
        <Route path="/mobile/orders" element={<MobileOrders />} />
      </Routes>
    </>
  )
}
