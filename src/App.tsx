import { useEffect, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { CartProvider } from './lib/cart'
import { useMediaQuery } from './lib/hooks'
import { PageTransition } from './components/PageTransition'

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
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

/**
 * Storefront routes serve the dedicated Stitch mobile screens on small
 * viewports instead of compressing the desktop layout.
 */
function Responsive({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) {
  const narrow = useMediaQuery('(max-width: 767px)')
  return <>{narrow ? mobile : desktop}</>
}

function PageFrame({ children }: { children: ReactNode }) {
  return <div className="animate-fade-in">{children}</div>
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <PageTransition direction="forward">
        <Routes>
        <Route
          path="/"
          element={
            <PageFrame>
              <Responsive desktop={<StorefrontHome />} mobile={<MobileHome />} />
            </PageFrame>
          }
        />
        <Route
          path="/search"
          element={
            <PageFrame>
              <Responsive desktop={<ProductSearch />} mobile={<MobileSearch />} />
            </PageFrame>
          }
        />
        <Route
          path="/product/:id"
          element={
            <PageFrame>
              <Responsive desktop={<ProductDetail />} mobile={<MobileProduct />} />
            </PageFrame>
          }
        />
        <Route
          path="/bag"
          element={
            <PageFrame>
              <Responsive desktop={<ShoppingBag />} mobile={<MobileBag />} />
            </PageFrame>
          }
        />
        <Route
          path="/checkout"
          element={
            <PageFrame>
              <Responsive desktop={<Checkout />} mobile={<MobileCheckout />} />
            </PageFrame>
          }
        />
        <Route
          path="/orders"
          element={
            <PageFrame>
              <Responsive desktop={<OrderHistory />} mobile={<MobileOrders />} />
            </PageFrame>
          }
        />

        <Route path="/admin" element={<PageFrame><AdminDashboard /></PageFrame>} />
        <Route path="/admin/products" element={<PageFrame><AdminProducts /></PageFrame>} />
        <Route path="/admin/inventory" element={<PageFrame><AdminInventory /></PageFrame>} />
        <Route path="/admin/customers" element={<PageFrame><AdminCustomers /></PageFrame>} />
        <Route path="/admin/categories" element={<PageFrame><AdminCategories /></PageFrame>} />
        <Route path="/admin/discounts" element={<PageFrame><AdminDiscounts /></PageFrame>} />

        <Route path="/studio" element={<PageFrame><CustomizationStudio /></PageFrame>} />

        <Route path="/mobile" element={<PageFrame><MobileHome /></PageFrame>} />
        <Route path="/mobile/search" element={<PageFrame><MobileSearch /></PageFrame>} />
        <Route path="/mobile/product" element={<PageFrame><MobileProduct /></PageFrame>} />
        <Route path="/mobile/bag" element={<PageFrame><MobileBag /></PageFrame>} />
        <Route path="/mobile/checkout" element={<PageFrame><MobileCheckout /></PageFrame>} />
        <Route path="/mobile/orders" element={<PageFrame><MobileOrders /></PageFrame>} />
      </Routes>
      </PageTransition>
    </CartProvider>
  )
}
