// Import Hook
import { use, useMemo, useRef } from "react";

// Import react-redux Dependencies
import { useSelector, useDispatch } from "react-redux";

// Import Search Text Reducer
import { handleSearchTextOnChange } from "../../features/searchTextSlice";

// Import Custom Hook
import UseToggle from "../../hooks/useToggle";
import useViewportWidth from "../../hooks/useViewportWidth";
import useOnClickOutside from "../../hooks/useOnClickOutside";

// Import Icon
import { CloseIcon2, SearchIcon } from "../../assets/SVGs";

function Search() {
    // Create a div ref
    const divRef = useRef();

    // State to toggle input search
    const [isSearchClicked, toggleIsSearchClicked, setSearchClicked] =
        UseToggle();

    // Hook to get the current viewport width
    const viewportWidth = useViewportWidth();

    // To know if viewport is greater than 1024px
    const isGreater = useMemo(() => {
        const isDesktop = viewportWidth >= 1024;

        isDesktop && setSearchClicked(false);
        return isDesktop;
    }, [viewportWidth]);

    // Call the useOnClickOutside hook passing the ref and the handler function
    useOnClickOutside(divRef, () => {
        viewportWidth < 1024 && setSearchClicked(false);
    });

    // Change useDispatch name and get the current search input state
    const dispatch = useDispatch();
    const searchText = useSelector((state) => state.searchText.value);

    return (
        <div className="lg:relative">
            <button onClick={toggleIsSearchClicked}>
                <SearchIcon className="lg:cursor-default" />
            </button>
            {((isSearchClicked && !isGreater) || isGreater) && (
                <div
                    ref={divRef}
                    className="grid absolute w-full lg:w-[max(220px,21.48vw)] lg:max-w-[309.31px] place-items-center bottom-0 lg:bottom-full left-0 lg:left-4.5 p-3 bg-white/85 dark:bg-dark/85 lg:bg-transparent lg:dark:bg-transparent backdrop-blur-md lg:backdrop-blur-none translate-y-full lg:translate-y-[calc(50%+9px)] translate-all! duration-500!"
                >
                    <input
                        type="text"
                        id="search"
                        placeholder="Search"
                        autoComplete="off"
                        value={searchText}
                        onChange={(e) =>
                            dispatch(handleSearchTextOnChange(e.target.value))
                        }
                        className="w-full pl-2 pr-6.5 py-px border border-dark dark:border-white/20 rounded-sm placeholder:text-sm placeholder:text-dark/60 dark:placeholder:text-white/60 focus:outline-1 focus:outline-mintLeaf input-search"
                    />
                    <button
                        onClick={() => dispatch(handleSearchTextOnChange(""))}
                        className="absolute right-5"
                    >
                        <CloseIcon2 className="size-3! fill-dark/60! dark:fill-white/60!" />
                    </button>
                </div>
            )}
        </div>
    );
}

export default Search;
