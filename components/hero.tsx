import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"

export default function Hero() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <section
      className="py-16 text-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/BG_01.png')" }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-left">
            <h1 className="text-2xl md:text-5xl text-primary mb-5 uppercase tracking-wider leading-tight">
              Betpipo Kazancin Yeni Adresi!
            </h1>
            <p className="text-muted mb-8 leading-relaxed">
              Betpipo Turkiye&apos;nin en yuksek oranli bahis ve casino platformu olarak kullanicilarına guvenli, hizli
              ve kazancli bir deneyim sunuyor. Canli bahis heyecanindan slot oyunlarina, canli casino masalarindan
              sanal bahislere kadar genis oyun yelpazesiyle sektorun oncu platformlarindan biri olmayi basardi.
            </p>
          </div>
          <div className="relative">
            <Image
              src="/images/hero_Image.png"
              alt="Hero Image"
              width={500}
              height={400}
              className="w-full max-w-[500px] h-auto rounded-[20px] mx-auto"
            />
          </div>
        </div>
        <div className="w-[40%] md:w-[20%] h-auto mx-auto my-8">
          <Image
            src="/images/betpipo-logo.svg"
            alt="logo"
            width={200}
            height={50}
            className="w-full h-full object-contain"
          />
        </div>
        <Link
          href={affiliateLink}
          target="_blank"
          className="inline-block px-10 py-5 bg-gradient-to-br from-primary to-primary-dark border-2 border-[#00ff88] rounded-[30px] text-background text-sm font-bold no-underline uppercase shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_0_40px_rgba(0,255,136,0.7)]"
        >
          BETPIPO ILE KAZANMAYA BASLA <Play className="inline-block ml-5 w-4 h-4 animate-pulse" />
        </Link>
      </div>
    </section>
  )
}
