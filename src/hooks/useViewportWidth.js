// Import Hooks
import { useState, useEffect } from "react";

function useViewportWidth() {
    // State to get the current viewport width
    const [width, setWidth] = useState(window.innerWidth);

    // Side effect to get the current viewport width
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);

        // Add event listener
        window.addEventListener("resize", handleResize);

        // Cleanup: Remove listener when component unmounts
        return () => window.removeEventListener("resize", handleResize);
    }, []); // Empty array so that useEffect just run in mounting phase

    return width;
}

export default useViewportWidth;
