function Rating(props) {
  return <span className="stars">{"★".repeat(props.rating)}</span>
}

export default Rating