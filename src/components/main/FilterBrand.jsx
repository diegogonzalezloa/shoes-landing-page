// Import Logos
import {
    AdidasLogo,
    ConverseLogo,
    NewBalanceLogo,
    NikeLogo,
    PumaLogo,
} from "../../assets/SVGs";

// Brands Array
const brands = [
    {
        name: "Nike",
        icon: <NikeLogo />,
    },
    {
        name: "Adidas",
        icon: <AdidasLogo />,
    },
    {
        name: "New Balance",
        icon: <NewBalanceLogo />,
    },
    {
        name: "Puma",
        icon: <PumaLogo />,
    },
    {
        name: "Converse",
        icon: <ConverseLogo />,
    },
];

function FilterBrand({ brandOfShoes, handleBrandOfShoes }) {
    return (
        <section className="mb-10">
            <h3>Filter by brand</h3>
            <ul className="flex gap-x-5 overflow-auto">
                {brands.map((brand, index) => (
                    <li
                        key={index}
                        className="flex-none w-18 aspect-square overflow-hidden"
                    >
                        <button
                            title={brand.name}
                            onClick={() =>
                                handleBrandOfShoes(
                                    brand.name === brandOfShoes
                                        ? null
                                        : brand.name,
                                )
                            }
                            style={{
                                borderWidth:
                                    brand.name === brandOfShoes ? "2px" : "0px",
                                borderStyle: "solid",
                            }}
                            className="size-full relative border-dark dark:border-white transition-[border-color]! cursor-pointer *:absolute hover:[&>i]:scale-90 *:transition-all!"
                        >
                            <i className="top-[50%] left-[50%] w-[65%] fill-dark dark:fill-white translate-[-50%] duration-100!">
                                {brand.icon}
                            </i>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default FilterBrand;
