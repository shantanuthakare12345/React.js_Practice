const Input = ({label, type, value, placeholder, handleChange}) => {
  return (
    <aside>
        <label htmlFor="">{label}</label>
        <input 
            type={type} 
            name={label}
            placeholder={placeholder} 
            value={value}
            onChange={handleChange} 
        />
    </aside>
  )
}

export default Input
