// Import Hook
import { useMemo } from "react";

// Import Custom Hook
import UseFetch from "../../hooks/UseFetch";
import fuzzySearch from "../../utils/fuzzySearch";

// Import react-redux Dependencies
import { useSelector, useDispatch } from "react-redux";

// Import Cart Reducers
import { addToCart } from "../../features/cartSlice";

// Import Icon
import { AddShoppingCartIcon } from "../../assets/SVGs";

function Collection({ brandOfShoes }) {
    // Fetch shoes list
    const [shoesList] = UseFetch(
        "https://6971859578fec16a63011095.mockapi.io/api/v1/shoes",
    );

    // Sorted shoes list. useMemo ensures the sorting logic only runs when the shoes prop changes, preventing unnecessary recalculations
    const sortedShoesList = useMemo(() => {
        if (!shoesList || shoesList.length === 0) return [];

        // Get all the shoes except the cover shoes.
        const filteredShoes = shoesList.filter((shoes) => shoes.id !== "cover");

        // Group shoes by brand
        const grouped = filteredShoes.reduce((acc, shoes) => {
            const { brand } = shoes;
            if (!acc[brand]) acc[brand] = [];
            acc[brand].push(shoes);
            return acc;
        }, {});

        // Get list of brands and find the maximum number of shoes in a single brand
        const brands = Object.keys(grouped);
        const maxCount = Math.max(...brands.map((b) => grouped[b].length));

        // Interleave the list
        const interleaved = [];
        for (let i = 0; i < maxCount; i++) {
            brands.forEach((brand) => {
                // If the brand has a shoe at this index, add it
                if (grouped[brand][i]) {
                    interleaved.push(grouped[brand][i]);
                }
            });
        }

        return interleaved;
    }, [shoesList]);

    // Get the current search text state
    const searchText = useSelector((state) => state.searchText.value);

    // Filtered shoes by brand by using useMemo
    const filteredShoes = useMemo(() => {
        if (searchText) {
            return fuzzySearch(searchText, sortedShoesList, ["brand", "name"]);
        } else {
            return sortedShoesList.filter((shoes) =>
                brandOfShoes ? shoes.brand === brandOfShoes : true,
            );
        }
    }, [sortedShoesList, brandOfShoes, searchText]);

    // Change useDispatch name and get cartItems useSelector
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cart);

    const idArr = useMemo(() => cartItems.map((item) => item.id), [cartItems]);

    return (
        <section>
            <h3 className="wrap-break-word">
                Collection (
                {searchText.trim() || (brandOfShoes ? brandOfShoes : "All")})
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-1.5 gap-y-12">
                {filteredShoes.length !== 0 ? (
                    filteredShoes.map((shoes) => {
                        const isIdIncluded = idArr.includes(shoes.id);

                        return (
                            <li key={shoes.id}>
                                <div className="grid relative aspect-square pb-[max(32px,8.89vw)] lg:pb-[max(60.5px,5.9vw)] 3xl:pb-30.75 justify-items-center items-end-safe bg-[radial-gradient(circle_at_30%_80%,var(--color-neutral-300),var(--color-neutral-200),var(--color-neutral-100))]  overflow-hidden shoes">
                                    <div className="size-full relative unselectable *:absolute *:left-[50%] *:translate-x-[-50%]">
                                        <img
                                            src={shoes.image}
                                            alt={`${shoes.brand} ${shoes.name}`}
                                            className="w-[70%] bottom-[11%] z-1 drop-shadow-md drop-shadow-dark/30"
                                        />
                                        <div className="w-[22%] aspect-square bottom-0 rounded-full bg-dark/75 blur-sm skew-45 -rotate-32"></div>
                                    </div>
                                    <button
                                        title={
                                            isIdIncluded
                                                ? "Remove this item from the shopping cart"
                                                : "Add this item to the shopping cart"
                                        }
                                        onClick={() =>
                                            dispatch(addToCart(shoes))
                                        }
                                        className="absolute top-[6%] left-[6%] w-[17%] aspect-square max-w-9.25 fill-white cursor-pointer *:absolute add-to-cart"
                                    >
                                        <div
                                            style={{
                                                backgroundColor: isIdIncluded
                                                    ? "#a1a1a1"
                                                    : "#52b788",
                                            }}
                                            className="top-0 left-0 w-full aspect-square rounded-full transition-[none]"
                                        ></div>
                                        <AddShoppingCartIcon className="top-[50%] left-[50%] w-[50%] translate-[-50%]" />
                                    </button>
                                </div>
                                <div className="mt-2 text-sm font-medium item-info">
                                    <p>
                                        <span>{shoes.brand}</span>{" "}
                                        <span>{shoes.name}</span>
                                    </p>
                                    <p>${shoes.price}</p>
                                </div>
                            </li>
                        );
                    })
                ) : (
                    <p>No items found.</p>
                )}
            </ul>
        </section>
    );
}

export default Collection;
