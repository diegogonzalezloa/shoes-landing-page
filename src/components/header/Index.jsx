// Import Hook
import { useEffect } from "react";

// Import Components
import Search from "./Search";
import ShoppingCart from "./shoppingCart/Index";

// Title of the page
const pageTitle = "Diego's Sneakers";

function Header() {
    useEffect(() => {
        document.title = pageTitle;
    }, []);

    return (
        <div className="fixed top-0 left-0 z-999 w-full h-14">
            <header className="flex max-w-360 h-full mx-auto px-6 sm:px-12 lg:px-18 justify-between items-center [&_button]:cursor-pointer [&_svg]:size-4.5 [&_svg]:stroke-dark dark:[&_svg]:stroke-white [&_svg]:fill-white [&>div]:grid [&>div]:place-content-center">
                <Search />
                <h1 className="text-[min(1rem,4.44vw)] uppercase font-bold tracking-wider">
                    {pageTitle}
                </h1>
                <ShoppingCart />
            </header>
            <div className="absolute top-0 left-0 -z-1 size-full bg-white/85 dark:bg-dark/85 backdrop-blur-md"></div>
        </div>
    );
}

export default Header;
