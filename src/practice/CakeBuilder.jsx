import { useState } from 'react'

// Step 1: data outside the component
const sizes = [
  { id: 1, label: '1 pound', price: 1800 },
  { id: 2, label: '2 pounds', price: 3400 },
]
const flavours = ['Chocolate', 'Vanilla', 'Red velvet']

function CakeBuilder() {
  // Step 2: four states
  const [sizeId, setSizeId] = useState(1)
  const [flavour, setFlavour] = useState('Chocolate')
  const [withMessage, setWithMessage] = useState(false)
  const [withCandles, setWithCandles] = useState(false)

  // Step 5: computed total (not state)
  const chosenSize = sizes.find((s) => s.id === sizeId)
  let total = chosenSize.price
  if (withMessage) total += 150
  if (withCandles) total += 100

  return (
    <div className="cake">
      <h2>Build your cake</h2>

      {/* Step 3: sizes with map */}
      <p>Size:</p>
      <div className="chips">
        {sizes.map((s) => (
          <button
            key={s.id}
            className={sizeId === s.id ? 'chip on' : 'chip'}
            onClick={() => setSizeId(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Step 3: flavours with map */}
      <p>Flavour:</p>
      <div className="chips">
        {flavours.map((f) => (
          <button
            key={f}
            className={flavour === f ? 'chip on' : 'chip'}
            onClick={() => setFlavour(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Step 4: toggle buttons */}
      <p>Extras:</p>
      <div className="chips">
        <button
          className={withMessage ? 'chip on' : 'chip'}
          onClick={() => setWithMessage(!withMessage)}
        >
          {withMessage ? '✓ ' : ''}Message on cake (+Rs 150)
        </button>
        <button
          className={withCandles ? 'chip on' : 'chip'}
          onClick={() => setWithCandles(!withCandles)}
        >
          {withCandles ? '✓ ' : ''}Candles (+Rs 100)
        </button>
      </div>

      <p className="cake-total">Total: Rs {total}</p>
      <p>{flavour} cake, {chosenSize.label}</p>
    </div>
  )
}

export default CakeBuilder