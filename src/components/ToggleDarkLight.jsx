// Import Hook
import { useState, useEffect } from "react";

// Import redux-react Dependencies
import { useSelector, useDispatch } from "react-redux";

// Import Theme Mode Reducer
import { toggleMode } from "../features/themeModeSlice";

// Import Icons
import { DarkModeIcon, LightModeIcon } from "../assets/SVGs";

// Mode list
const modeList = [
    {
        mode: "Dark",
        icon: <DarkModeIcon />,
    },
    {
        mode: "Light",
        icon: <LightModeIcon />,
    },
];

function ToggleDarkLight() {
    // Mode state
    const [mode, setMode] = useState(null);

    // Change name to dispatch() and get the current theme mode
    const dispatch = useDispatch();
    const themeMode = useSelector((state) => state.themeMode.value);

    // This side effect changes the mode each time the "isDark" state changes, with a delay of 500 milliseconds.
    useEffect(() => {
        setTimeout(
            () => setMode(themeMode ? modeList[1].icon : modeList[0].icon),
            500,
        );

        return () => clearTimeout;
    }, [themeMode]);

    return (
        <button
            onClick={() => dispatch(toggleMode())}
            title={themeMode ? "Turn into light mode" : "Turn into dark mode"}
            className="fixed w-11 sm:w-[max(44px,6.87vw)] sm:max-w-12.5 aspect-square bottom-3 right-3 bg-dark dark:bg-white text-white dark:text-dark shadow-dark/40 dark:shadow-white/20 shadow-lg cursor-pointer rounded-full stroke-white fill-white dark:stroke-dark dark:fill-dark overflow-hidden"
        >
            <div
                style={{
                    top: themeMode ? "-6%" : "6%",
                    left: themeMode ? "6%" : "-6%",
                }}
                className="absolute size-full aspect-square *:absolute transition-all! duration-500!"
            >
                <div
                    style={{
                        scale: themeMode ? "125%" : "100%",
                    }}
                    className="w-[40%] aspect-square top-[50%] left-[50%] translate-[-50%] transition-all! duration-500!"
                >
                    {mode}
                </div>
            </div>
        </button>
    );
}

export default ToggleDarkLight;
