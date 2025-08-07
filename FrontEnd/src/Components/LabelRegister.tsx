interface LabelProps {
    name: string;
}
function Label({name}: LabelProps) {
    return (
      <label htmlFor={name} className="block mb-2">
           {name}
          </label>
    )
  }
  
  export default Label