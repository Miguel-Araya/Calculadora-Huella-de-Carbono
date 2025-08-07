import React from "react";

type LabelProps = {
    labelText: string;
};

const Label: React.FC<LabelProps> = ({ labelText }) => {
    return <label className="text-2xl font-bold mb-2" >{labelText}</label>;
};

export default Label;
