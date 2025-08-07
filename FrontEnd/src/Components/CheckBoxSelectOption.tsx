import React, { useState } from "react";

type SelectDropdownProps = {
    options: string[];
    label?: string;
    onChange: (value: string) => void;
};

const SelectDropdown: React.FC<SelectDropdownProps> = ({ options, label, onChange }) => {
    const [selectedValue, setSelectedValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedValue(e.target.value);
        onChange(e.target.value);
    };

    return (
        <div>
            {label && <label>{label}</label>}
            <select className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" value={selectedValue} onChange={handleChange}>
                <option value="" disabled>Seleccione una opción</option>
                {options.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
        </div>
    );
};

export default SelectDropdown;