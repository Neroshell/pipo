import Image from "next/image"
import Link from "next/link"

export default function Header() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <header className="py-5 border-b border-primary/10">
      <div className="container">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="w-[25%] min-w-[150px]">
            <Image
              src="/images/betpipo-logo.svg"
              alt="betpipo-logo"
              width={200}
              height={50}
              className="w-full h-auto"
            />
          </div>
          <div className="flex gap-2.5">
            <Link
              href={affiliateLink}
              target="_blank"
              className="px-4 py-2 md:px-10 md:py-4 bg-primary border-2 border-primary rounded-[20px] text-white text-xs font-bold no-underline transition-all duration-300 hover:bg-primary hover:text-background"
            >
              UYE OL
            </Link>
            <Link
              href={affiliateLink}
              target="_blank"
              className="px-4 py-2 md:px-10 md:py-4 bg-transparent border border-primary rounded-[20px] text-primary text-xs font-bold no-underline transition-all duration-300 hover:bg-primary hover:text-background"
            >
              GIRIS YAP
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
