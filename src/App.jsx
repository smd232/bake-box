import { useState, useEffect } from 'react'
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
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tries, setTries] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError('')

    fetch('https://api.gutech.example/products')
      .then((res) => {
        if (!res.ok) throw new Error('Server said ' + res.status)
        return res.json()
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [tries])

    if (loading) return <p className="page">Loading the menu...</p>

  if (error !== '') {
    return (
      <div className="page">
        <p>Sorry: {error}</p>
        <button onClick={() => setTries(tries + 1)}>Try again</button>
      </div>
    )
  }

  return (
    <div className="page">
      {/* <EffectLab />      */}
      {/* <TabTitle /> */}
      {/* <WaterTracker /> */}
      {/* <MoodChecker /> */}
      {/* <BakeTimer /> */}
      <NoteBox />
      <ShopHeader />
      <ProductSection products={products} />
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