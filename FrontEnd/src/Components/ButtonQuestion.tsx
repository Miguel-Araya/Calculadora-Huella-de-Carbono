import React from "react";

type ButtonProps = {
    text?: string;
    onClick?: () => void;
};

const Button: React.FC<ButtonProps> = ({ text , onClick }) => {
    return (
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full shadow-md text-lg transition-all" onClick={onClick}>
            {text}
        </button>
    );
};

export default Button;