import Image from "next/image";
import Link from "next/link";

export default function Brand({ className = "", priority = false }) {
  return (
    <Link href="/" aria-label="Growgle home" className={`growgle-brand ${className}`}>
      <Image
        src="/logo.png"
        alt="Growgle"
        width={134}
        height={46}
        priority={priority}
        className="h-auto w-full"
      />
    </Link>
  );
}
