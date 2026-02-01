import { useEffect } from "react";
import { useSelector } from "react-redux";

/**
 * Syncs a Redux array state to LocalStorage with debouncing.
 * * @param {string} key - The localStorage key to save to.
 * @param {Function} selector - The Redux selector function to get the array.
 * @param {number} [delay=500] - (Optional) Debounce delay in milliseconds.
 */

export const useReduxToLocalStorage = (key, selector, delay = 500) => {
    const data = useSelector(selector);

    useEffect(() => {
        // timeout to debounce the save operation
        const handler = setTimeout(() => {
            try {
                // Check if data is an array and has items
                if (
                    (Array.isArray(data.cartItems) &&
                        data.cartItems.length > 0) ||
                    data.value
                ) {
                    const serializedData = JSON.stringify(data);
                    localStorage.setItem(key, serializedData);
                } else {
                    // If empty or invalid, clear the storage to keep it clean
                    localStorage.removeItem(key);
                }
            } catch (error) {
                console.warn(
                    `Error syncing key "${key}" to localStorage:`,
                    error,
                );
            }
        }, delay);

        // Cleanup: Clear the timeout if data change again before the delay finishes
        return () => clearTimeout(handler);
    }, [data, key, delay]);
};
