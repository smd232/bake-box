import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'
import EventLab from './practice/EventLab'
import WaterTracker from "./practice/WaterTracker"
import FAQ from "./practice/FAQ"
import StarRating from "./practice/StarRating"
import CakeBuilder from './practice/CakeBuilder'
import MoodChecker from './practice/MoodChecker'
import EffectLab from './practice/EffectLab'  
import TabTitle from './practice/TabTitle'
import BakeTimer from './practice/BakeTimer'
import NoteBox from './practice/NoteBox'

function App() {
  return (
    <div className="page">
      {/* <EffectLab />      */}
      {/* <TabTitle /> */}
      {/* <WaterTracker /> */}
      {/* <MoodChecker /> */}
      {/* <BakeTimer /> */}
      <NoteBox /> 
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <CartSummary />
      <StarRating />
      <br />
      <CakeBuilder />
      <FAQ />
      <Footer />
      {/* <EventLab /> */}
    </div>


  )
}

export default App