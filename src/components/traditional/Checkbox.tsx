import React, { useId, type SetStateAction } from "react";

interface Props {
    checked :  boolean,
    label: string,
    onChange: React.Dispatch<SetStateAction<boolean>>
}


export const Checkbox = function ({checked, onChange, label}: Props) {

    const id = useId()

    return (
        <div className="form-check">
            <input 
                id={id} 
                type="checkbox" 
                checked={checked}  
                className="form-check-input"
                onChange={function (e) {
                    onChange(e.target.checked)
                }}
            />
            <label className="form-check-label" htmlFor={id}>{label}</label>
        </div>
    )
}