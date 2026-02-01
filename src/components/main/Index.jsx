// Import Hooks
import { useState, useEffect } from "react";

// Import react-redux Dependency
import { useDispatch } from "react-redux";

// Import Search Text Reducer
import { handleSearchTextOnChange } from "../../features/searchTextSlice";

// Import Components
import Cover from "./Cover";
import FilterBrand from "./FilterBrand";
import Collection from "./Collection";

function Main() {
    const [brandOfShoes, setBrandOfShoes] = useState(null);

    const handleBrandOfShoes = (brand) => setBrandOfShoes(brand);

    // Every time brand of shoes changes, the search input reset
    const dispatch = useDispatch();
    useEffect(() => {
        const resetSearchText = () => dispatch(handleSearchTextOnChange(""));

        resetSearchText();
    }, [brandOfShoes]);

    return (
        <div>
            <main>
                <Cover />
                <div className="sticky top-0 pt-10 pb-16 px-6 sm:px-12 lg:px-18 bg-white dark:bg-dark">
                    <div className="max-w-480 mx-auto">
                        <FilterBrand
                            brandOfShoes={brandOfShoes}
                            handleBrandOfShoes={handleBrandOfShoes}
                        />
                        <Collection brandOfShoes={brandOfShoes} />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Main;
