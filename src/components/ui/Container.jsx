function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-7xl px-6 md:px-12 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Container
