import Image from "next/image"

const features = [
  {
    title: "Her yatirimda limitsiz zafer!",
    subtitle: "Betpipo Kazanc",
    image: "/images/Bonus_01.png",
    alt: "Yatirima",
  },
  {
    title: "Spor bahislerinde %100 guc!",
    subtitle: "Betpipo Bahis",
    image: "/images/Bonus_02.png",
    alt: "Hosgeldin Bonusu",
  },
  {
    title: "Bonuslarla durmadan kazan!",
    subtitle: "Betpipo Bonusu",
    image: "/images/Bonus_03.png",
    alt: "Bonusta",
  },
  {
    title: "Kazancini saniyede cek!",
    subtitle: "Betpipo Odeme",
    image: "/images/Bonus_04.png",
    alt: "Sinirsiz Cekim",
  },
  {
    title: "Casino'da efsane baslangic!",
    subtitle: "Betpipo Casino",
    image: "/images/Bonus_05.png",
    alt: "Casino",
  },
  {
    title: "Muhtesem oduller kapida!",
    subtitle: "Betpipo Cekilis",
    image: "/images/Bonus_06.png",
    alt: "Cekilis",
  },
]

export default function FeaturesGrid() {
  return (
    <section
      className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-16 border-t-2 border-b-2 border-primary bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/BG_02.png')" }}
    >
      {features.map((feature, index) => (
        <div
          key={index}
          className="relative bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary rounded-[20px] p-5 overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-[0_0_30px_rgba(0,255,136,0.3)] hover:translate-y-[-5px]"
        >
          <div className="absolute top-2.5 left-2.5 w-10 h-20 bg-gradient-to-b from-primary to-transparent rounded-[20px] opacity-80" />
          <h3 className="text-primary text-lg mb-1 uppercase relative z-10">{feature.title}</h3>
          <p className="text-muted text-xs mb-4 relative z-10">{feature.subtitle}</p>
          <div className="w-full h-auto bg-gradient-to-br from-primary/20 to-primary/5 rounded-[15px] flex items-center justify-center overflow-hidden">
            <Image
              src={feature.image}
              alt={feature.alt}
              width={300}
              height={200}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      ))}
    </section>
  )
}
