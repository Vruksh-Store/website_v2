import Image from "next/image";
import Link from "next/link";
// import logo from "../images/logo/logo.png";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image
        src="/logo.png"
        alt="Vruksh Special School Logo"
        width={100}
        height={40}
        className="rounded-md w-70"
      />
    </Link>
  );
}
