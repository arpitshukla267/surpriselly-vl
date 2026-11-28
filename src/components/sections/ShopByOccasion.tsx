import Image from "next/image";
import Link from "next/link";

type Occasion = {
  label: string;
  href: string;
  image: string;
};

const OCCASIONS: Occasion[] = [
  {
    label: "Birthday",
    href: "/occasions/birthday",
    image: "/occasions/birthday.png",
  },
  {
    label: "Anniversary",
    href: "/occasions/anniversary",
    image: "/occasions/anniversary.png",
  },
  {
    label: "Congratulations",
    href: "/occasions/congratulations",
    image: "/occasions/congratulations.png",
  },
  {
    label: "Festive",
    href: "/occasions/festive",
    image: "/occasions/festive.png",
  },
  {
    label: "Corporate",
    href: "/occasions/corporate",
    image: "/occasions/corporate.png",
  },
  {
    label: "Self Care",
    href: "/occasions/self-care",
    image: "/occasions/self-care.png",
  },
  { label: "Kids", href: "/occasions/kids", image: "/occasions/kids.png" },
  {
    label: "Thank You",
    href: "/occasions/thank-you",
    image: "/occasions/thank-you.png",
  },
];

export default function ShopByOccasion() {
  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1536px] px-6 lg:px-10">
        <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
          Shop by Occasion
        </h2>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {OCCASIONS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group flex h-full flex-col items-center justify-center gap-3 rounded-3xl bg-neutral-50 px-3 py-6 transition-all duration-200 hover:-translate-y-1 hover:bg-neutral-100 hover:shadow-md"
              >
                <div className="relative h-16 w-16 transition-transform duration-200 group-hover:scale-110">
                  <Image
                    src={item.image}
                    alt={`${item.label} hampers`}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <span className="text-center text-sm font-medium leading-tight text-neutral-900">
                  {item.label}
                  <br />
                  Hampers
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
