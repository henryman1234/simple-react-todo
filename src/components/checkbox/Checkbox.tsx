import React from "react";
import "./checkbox.css";
import { Square, SquareCheck } from "lucide-react";

const Checkbox = ({checked, onClick}) => {
    return (
        <div className="checkbox" onClick={onClick}>
            {!checked  && <div className="unchecked">
                <Square className="icon"/>
            </div>}

            {checked  && <div className="checked">
                <SquareCheck className="icon"/>
            </div>}
        </div>
    )
}

export default Checkbox