import React, { forwardRef, useId } from "react";

/**
 * 
 * @param {string} placeholder 
 * @param {string} value 
 * @param {string} title 
 * @param {(e: Event) => void} onChange 
 * @returns  {JSX.Element}
 */

export const Input = function Input ({placeholder, value, onChange, title}) {

    const id = useId()

    return (
        <div className="form-group">
            <label  className="form-label" htmlFor={id}>{title}</label>

            <input 
                type="text" 
                id={id}
                placeholder={placeholder}
                value={value}
                className="form-control"
                onChange={function(e){
                    onChange(e.target.value)
                }}
            />
        </div>
    )
}


Input.displayName = "Input"