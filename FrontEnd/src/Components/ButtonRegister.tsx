interface ButtonProps {
    text: string
    }
function Button({text} : ButtonProps) {
    return (
      <button
        type="submit"
        className="w-fit rounded-lg text-sm px-5 py-2 focus:outline-none h-[50px] border bg-green-700 hover:bg-green-800 focus:bg-green-900 border-green-700 text-white focus:ring-4 focus:ring-green-300 hover:ring-4 hover:ring-green-200 transition-all duration-300"


      >
        <div className="flex gap-2 items-center"> {text} </div>
       
      </button>
    )
  }
  
  export default Button