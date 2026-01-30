import Link from "next/link"
import Image from "next/image"

export default function Header() {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link href="/">
              <Image
                src="/images/betpipo-logo.svg"
                alt="betpipo-logo"
                width={200}
                height={50}
                priority
              />
            </Link>
          </div>
          <div className="header-buttons">
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-header btn-one"
            >
              ÜYE OL
            </a>
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-header btn-two"
            >
              GİRİŞ YAP
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
