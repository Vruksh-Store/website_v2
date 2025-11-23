import Image from "next/image";
import Link from "next/link";
import logo from "../images/logo/logo.png";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image
        src={logo}
        alt="Vruksh Special School Logo"
        width={40}
        height={40}
        className="rounded-md"
      />
    </Link>
  );
}
