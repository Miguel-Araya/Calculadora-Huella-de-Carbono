import { FieldValues, UseFormRegister } from "react-hook-form";
import { FieldError } from "react-hook-form";
interface InputRegisterProps {
  type: string;
  id: string;
  label: string;
  register: ReturnType<UseFormRegister<FieldValues>>;
  error?:  FieldError;
}

function InputRegister({ type, id, label, register, error }: InputRegisterProps) {
  return (
    <div className="w-full p-2 bg-white rounded-lg">
      <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <input
        type={type}
        id={id}
        {...register} 
        className="text-sm custom-input w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm transition duration-300 ease-in-out transform focus:-translate-y-1 focus:outline-blue-300 hover:shadow-lg hover:border-blue-300 bg-gray-100"
      />
      {error && <span className="text-red-400 text-sm">{error.message}</span>}
    </div>
  );
}

export default InputRegister;
