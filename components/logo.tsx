import Image from "next/image"
import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image
        src="/placeholder.svg?height=40&width=40"
        alt="Vruksh Special School Logo"
        width={40}
        height={40}
        className="rounded-md"
      />
    </Link>
  )
}
