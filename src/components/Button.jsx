function Button({ children, type = 'button', className = 'button' }) {
  return (
    <button className={className} type={type}>
      {children}
    </button>
  )
}

export default Button
