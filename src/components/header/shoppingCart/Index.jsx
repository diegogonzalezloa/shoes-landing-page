// Import react-redux dependency
import { useSelector, useDispatch } from "react-redux";

// Import Modal Window Reducers
import { toggleWindow } from "../../../features/modalWindowSlice";

// Import Component
import ModalWindow from "./ModalWindow";

// Import SVG
import { ShoppingCartIcon } from "../../../assets/SVGs";

function ShoppingCart() {
    // Change useDispatch name to just dispatch
    const dispatch = useDispatch();

    // Get current state of cart
    const { cartItems } = useSelector((state) => state.cart);

    return (
        <div>
            <button
                onClick={() => dispatch(toggleWindow())}
                className="relative mr-2 text-white hover:scale-106"
            >
                <ShoppingCartIcon />
                <span
                    style={{
                        backgroundColor:
                            cartItems.length === 0 ? "#52b788" : "#e5383b",
                    }}
                    className="h-full absolute top-0 right-0 translate-y-[-50%] translate-x-[50%] grid place-items-center aspect-square p-0.5 text-[8px] font-semibold rounded-full transition-[none]!"
                >
                    {cartItems.length}
                </span>
            </button>
            <ModalWindow />
        </div>
    );
}

export default ShoppingCart;
