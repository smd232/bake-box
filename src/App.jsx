import Broken from './Broken'
import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className="page">
      <Broken />
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <CartSummary />
      <Footer />
    </div>
  )
}

export default App