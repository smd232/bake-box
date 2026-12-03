import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'
import EventLab from './practice/EventLab'

function App() {
  return (
    <div className="page">
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <CartSummary />
      <Footer />
      <EventLab />
    </div>
  )
}

export default App