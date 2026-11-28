function Badge(props) {
  let style = 'badge badge-bestseller'

  if (props.text === 'New') {
    style = 'badge badge-new'
  }
  if (props.text === 'Sold out') {
    style = 'badge badge-soldout'
  }

  return <span className={style}>{props.text}</span>
}

export default Badge