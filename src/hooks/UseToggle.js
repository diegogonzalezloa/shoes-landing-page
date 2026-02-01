// Import Hook
import { useState } from "react";

function UseToggle(initialValue = false) {
    // console.log(localStorage.getItem(key));

    const [value, setValue] = useState(initialValue);

    const toggle = () => setValue(!value);

    return [value, toggle, setValue];
}

export default UseToggle;
