import Image from "next/image";
import Link from "next/link";
import { PRODUCT_ATTRIBUTES } from "@/features/products/services/attributes";

const RECIPIENT_IMAGES: Record<string, string> = {
  "for-him": "/images/recipient/for-him.png",
  "for-her": "/images/recipient/for-her.png",
  "for-kids": "/images/recipient/for-kids.png",
};

export default function ShopByRecipient() {
  const recipients = PRODUCT_ATTRIBUTES.recipient.values.filter(
    (recipient) => RECIPIENT_IMAGES[recipient.id],
  );

  return (
    <section className="w-full bg-white py-10 ">
      <div className="mx-auto grid max-w-[95vw] grid-cols-1 gap-4 px-6 sm:grid-cols-3 lg:gap-6 lg:px-10">
        {recipients.map((recipient) => (
          <Link
            key={recipient.id}
            href={recipient.href}
            aria-label={recipient.label}
            className="relative block aspect-[16/10] overflow-hidden rounded-3xl"
          >
            <Image
              src={RECIPIENT_IMAGES[recipient.id]}
              alt={recipient.label}
              fill
              sizes="(min-width: 1536px) 480px, (min-width: 640px) 33vw, 100vw"
              className="object-fill"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}