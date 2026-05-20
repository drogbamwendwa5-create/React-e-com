function InputField({ id, name, label, type = 'text', placeholder }) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} name={name} type={type} placeholder={placeholder} />
    </label>
  )
}

export default InputField
