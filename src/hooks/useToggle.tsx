import React, { useState } from "react";

 export const useToggle = function (initialValue:boolean = false ): [boolean, () => void] {

    const [state, setState] = useState(initialValue)

    const toggleCheck = function () {
        setState(function (v) {
            return !v
        })
    }

    return [state, toggleCheck] 
}


export const useIncrement = function (initialValue = 0): [number, () => void ,  () => void] {

    const [count, setCount] = useState(initialValue)

    return [
        count,
        function () {
            setCount(count + 1)
        },
        function () {
            setCount(count - 1)
        }
    ]
}