// Import react-redux Dependency
import { useSelector } from "react-redux";

// Import  Custom Hook
import { useReduxToLocalStorage } from "./hooks/useReduxToLocalStorage";

// Import Components
import Header from "./components/header/Index";
import Main from "./components/main/Index";
import ToggleDarkLight from "./components/ToggleDarkLight";

// Define the selector
const selectCart = (state) => state.cart;
const selectThemeMode = (state) => state.themeMode;

function App() {
    // Call the hook to storage the cart and theme mode object in the local store
    useReduxToLocalStorage("user_cart", selectCart);
    useReduxToLocalStorage("user_themeMode", selectThemeMode);

    // Get the current theme mode
    const themeMode = useSelector((state) => state.themeMode.value);

    return (
        <div
            className={`${themeMode ? "dark" : ""} text-dark dark:text-white dark:bg-dark transition-all duration-500 ease-in-out **:transition-[color,background-color,fill,stroke] **:duration-500 **:ease-in-out`}
        >
            {/* Header */}
            <Header />

            {/* Main */}
            <Main />

            {/* Toggle dark/light button */}
            <ToggleDarkLight />
        </div>
    );
}

export default App;
