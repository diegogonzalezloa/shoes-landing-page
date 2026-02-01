// Import Redux Dependencies
import { useSelector, useDispatch } from "react-redux";

// Import Modal Window Reducer
import { toggleWindow } from "../../features/modalWindowSlice";

// Import custom hook
import UseFetch from "../../hooks/UseFetch";

function Cover() {
    const [shoesCover] = UseFetch(
        "https://6971859578fec16a63011095.mockapi.io/api/v1/shoes/cover",
    );

    // Change the name to dispatch and get current toggle window state
    const dispatch = useDispatch();
    const isWindowOpened = useSelector((state) => state.modalWindow.value);

    return (
        <section className="sticky top-0 h-dvh max-h-140 pt-14">
            <div className="absolute -z-1 **:absolute size-full unselectable">
                <div className="absolute top-0 left-[50%] z-1 w-full translate-x-[-50%] pt-2 text-[min(13px,3.71vw)] font-medium text-center animate-pulse">
                    Shipping is free for purchases of $100 or more.
                </div>
                <div className="size-full blur-2xl">
                    <div className="size-full bg-[radial-gradient(ellipse_at_50%_50%,var(--color-neutral-400),var(--color-neutral-300),var(--color-neutral-200),var(--color-neutral-100),var(--color-neutral-50),white)]"></div>
                    <div className="size-full bg-[linear-gradient(90deg,var(--color-neutral-300),transparent)]"></div>
                </div>
                <div className="top-[50%] left-[50%] w-[70%] max-w-80 aspect-1/2 translate-x-[-50%] translate-y-[-62.5%]">
                    <img
                        src={shoesCover.image}
                        alt={`Cover Image - ${shoesCover.brand} ${shoesCover.name}`}
                        className="top-[50%] left-[50%] w-full drop-shadow-md drop-shadow-dark/40 translate-x-[-37.5%] translate-y-[-50%] rotate-45"
                    />
                    <div className="bottom-0 left-[50%] w-[55%] aspect-2/1 bg-dark/70 translate-[-50%] rounded-full -skew-x-40 -skew-y-20 rotate-27 blur-xl"></div>
                </div>
            </div>
            <div className="grid h-full place-items-center">
                <div className="flex max-w-[90%] flex-col gap-y-5 items-baseline">
                    <p className="-mb-4 text-darkOrange uppercase font-bold tracking-wider">
                        New Arrival
                    </p>
                    <h2 className="text-[50px] text-white drop-shadow-md drop-shadow-dark/75 leading-12 font-extrabold">
                        Step Into the Future
                    </h2>
                    <p className="max-w-60 text-dark/85">
                        Discover the next generation of performance footwear
                        engineered for the streets.
                    </p>
                    <button
                        onClick={() =>
                            !isWindowOpened && dispatch(toggleWindow())
                        }
                        className="px-6 py-3 text-white bg-dark/85 hover:bg-dark rounded-full cursor-pointer transition-all duration-75!"
                    >
                        Shop Now
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Cover;
