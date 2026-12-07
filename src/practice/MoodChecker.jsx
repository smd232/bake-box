import { useState } from 'react'
import MoodButton from './MoodButton'
import { moods } from '../data/moods.js'

function MoodChecker() {
  // two states: text + true/false
  const [mood, setMood] = useState('')
  const [showTip, setShowTip] = useState(false)

  // computed (not stored in state)
  const chosen = moods.find((m) => m.name === mood)
  const message = chosen ? chosen.message : 'No mood picked yet. How are you feeling?'

  return (
    <div className="mood-box">
      <h2>Mood picker</h2>

      <div className="chips">
        {moods.map((m) => (
          <MoodButton
            key={m.id}
            name={m.name}
            emoji={m.emoji}
            selected={mood === m.name}
            onPick={(name) => setMood(name)}
          />
        ))}
      </div>

      {chosen && <p className="mood-title">You feel {chosen.name} {chosen.emoji}</p>}
      <p className="mood-message">{message}</p>

      <button className="mood-reset" onClick={() => setShowTip(!showTip)}>
        {showTip ? 'Hide tip' : 'Show tip'}
      </button>
      {showTip && <p className="mood-tip">Tip: there is no wrong mood. Be honest with yourself.</p>}

      {chosen && (
        <button className="mood-reset" onClick={() => setMood('')}>
          Clear mood
        </button>
      )}
    </div>
  )
}

export default MoodChecker