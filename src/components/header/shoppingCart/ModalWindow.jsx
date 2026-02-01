// Import Hook
import { useRef } from "react";

// Import Custom Hook
import useOnClickOutside from "../../../hooks/useOnClickOutside";

// Import Redux Dependencies
import { useSelector, useDispatch } from "react-redux";

// Import Modal Window Reducer
import { toggleWindow } from "../../../features/modalWindowSlice";

// Import Cart Reducers
import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} from "../../../features/cartSlice";

// Import Icons svg
import {
    BagIcon,
    CashIcon,
    CloseIcon,
    CreditCartIcon,
    TrashIcon,
    WalletIcon,
} from "../../../assets/SVGs";

// Money Icons Array
const moneyIconsArr = [<CashIcon />, <WalletIcon />, <CreditCartIcon />];

function ModalWindow() {
    // Create div ref
    const divRef = useRef();

    // Change to dispatch name
    const dispatch = useDispatch();

    // Get modal window state and cart items state
    const isWindowOpened = useSelector((state) => state.modalWindow.value);
    const { cartItems, totalAmount, shipping } = useSelector(
        (state) => state.cart,
    );

    useOnClickOutside(divRef, () => isWindowOpened && dispatch(toggleWindow()));

    return (
        <div
            ref={divRef}
            style={{
                transform: isWindowOpened
                    ? "translateX(0%)"
                    : "translateX(100%)",
                boxShadow: isWindowOpened ? "-5px 0px 20px #00000044" : "none",
            }}
            className="absolute top-0 right-0 grid grid-rows-[max-content_1fr] w-[90%] max-w-100 h-dvh p-5 bg-neutral-100 dark:bg-neutral-700 transition-[transform]! duration-500!"
        >
            <div className="flex justify-between items-center pb-4 border-b border-dark dark:border-white *:flex *:items-center *:gap-x-3">
                <div>
                    <BagIcon className="size-4.5!" />
                    <h3 className="text-base m-0">Your Bag</h3>
                </div>
                <div>
                    <p className="text-sm">{cartItems.length} Items</p>
                    <button onClick={() => dispatch(toggleWindow())}>
                        <CloseIcon className="size-6! fill-dark! dark:fill-white!" />
                    </button>
                </div>
            </div>

            <div className="max-h-[1fr] grid grid-rows-[max-content_1fr_max-content] mt-6 text-sm overflow-hidden">
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => dispatch(clearCart())}
                        className="underline"
                    >
                        Clear all
                    </button>
                </div>
                <ul className="max-h-[1fr] flex flex-col gap-y-4 pb-4 overflow-auto">
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <li
                                key={item.id}
                                className="grid grid-cols-[max-content_1fr] gap-x-4 p-3 bg-neutral-300/40 dark:bg-neutral-600/50"
                            >
                                <div className="grid place-content-center w-20 aspect-square p-[10%] bg-white/40 dark:bg-white/70">
                                    <img
                                        src={item.image}
                                        alt={`${item.brand} ${item.name} Image`}
                                    />
                                </div>
                                <div className="font-semibold">
                                    <div className="flex justify-between items-start gap-x-6">
                                        <p>
                                            {item.brand} {item.name}
                                        </p>
                                        <button
                                            onClick={() =>
                                                dispatch(
                                                    removeFromCart(item.id),
                                                )
                                            }
                                            className="cursor-pointer"
                                        >
                                            <TrashIcon className="w-4! stroke-dark/80! dark:stroke-white/80!" />
                                        </button>
                                    </div>
                                    <div className="flex justify-between items-center mt-4">
                                        <div className="flex border border-dark/20 dark:border-neutral-500/80 [&>button]:px-1.5 [&>button]:bg-neutral-300/80 dark:[&>button]:bg-neutral-500/80 [&>button]:cursor-pointer">
                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        decreaseQuantity(
                                                            item.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                -
                                            </button>
                                            <p className="w-7 text-center">
                                                {item.quantity}
                                            </p>
                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        increaseQuantity(
                                                            item.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p>${item.price * item.quantity}</p>
                                    </div>
                                </div>
                            </li>
                        ))
                    ) : (
                        <p>Nothing has been added yet.</p>
                    )}
                </ul>
                <div className="flex flex-col gap-y-4 pt-5 [&_p]:flex [&_p]:justify-between [&_p]:items-center">
                    <div className="pb-4 border-b border-dark/50 dark:border-white/50 [&>p>span:first-child]:text-dark/80 dark:[&>p>span:first-child]:text-white/80 [&>p>span:nth-child(2)]:font-semibold">
                        <p>
                            <span>Subtotal</span>
                            <span>${totalAmount}</span>
                        </p>
                        <p>
                            <span>Estimated Shipping</span>
                            <span>{shipping ? `$${shipping}` : "Free"}</span>
                        </p>
                    </div>
                    <p className="font-bold">
                        <span>Total</span>
                        <span className="text-lg">
                            ${totalAmount + shipping}
                        </span>
                    </p>
                    <div className="self-center">
                        <button className="w-max px-4 py-2 text-white bg-darkOrange hover:bg-amber-600 cursor-pointer">
                            Proceed to checkout
                        </button>
                        <ul className="flex justify-center gap-x-3.5 mt-4">
                            {moneyIconsArr.map((icon, index) => (
                                <li
                                    key={index}
                                    className="[&>svg]:size-5! [&>svg]:fill-dark/60! dark:[&>svg]:fill-white/60! [&>svg]:stroke-dark/60 dark:[&>svg]:stroke-white/60"
                                >
                                    {icon}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ModalWindow;
