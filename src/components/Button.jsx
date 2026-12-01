

const Button = ({btntext, className}) => {
  return (
    <button className= {`bg-green-400 py-2 px-5 rounded-xl text-white uppercase  ${className} `}>
        
        
        {btntext} </button>
  )
}

export default Button