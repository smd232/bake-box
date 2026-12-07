function MoodButton(props) {
  return (
    <button
      className={props.selected ? 'mood-btn on' : 'mood-btn'}
      onClick={() => props.onPick(props.name)}
    >
      {props.emoji} {props.name}
    </button>
  )
}

export default MoodButton