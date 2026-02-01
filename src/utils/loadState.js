export const loadState = (key) => {
    try {
        const serializedState = localStorage.getItem(key);
        if (serializedState === null) {
            return undefined; // Let Redux use the default slice state
        }
        return JSON.parse(serializedState);
    } catch (error) {
        console.error("Could not load state", error);
        return undefined;
    }
};
