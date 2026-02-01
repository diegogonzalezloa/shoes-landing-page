// Import Hooks
import { useState, useEffect } from "react";

function UseFetch(url) {
    // STATE: To store the data and status
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // SIDE EFFECT: Run this only when component mounts
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch url
                const response = await fetch(url);

                // Check if the request was successful
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }

                // Convert data to JSON
                const JSONData = await response.json();

                // Save data to state
                setData(JSONData);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []); // <--- The empty array [] means "Run only once on mount"

    return [data, isLoading, error];
}

export default UseFetch;
