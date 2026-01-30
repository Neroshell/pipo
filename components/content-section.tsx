import Image from "next/image"
import Link from "next/link"
import {
  Gamepad2,
  Trophy,
  Dices,
  TableTennis,
  Footprints,
  Circle,
  Diamond,
  Clover,
  Heart,
  Star,
  Coins,
  Gem,
  Moon,
} from "lucide-react"

const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

const sections = [
  {
    cardTitle: "Betpipo Canli Bahis",
    cardSubtitle: "En Yuksek Oranlar Sinirsiz Secenek",
    cardImage: "/images/Category_01.png",
    cardAlt: "Canli Bahis",
    contentTitle: "Betpipo Canli Bahisler",
    contentText:
      "Betpipo canli bahis platformunda futbol, basketbol, tenis, voleybol ve e-spor dahil 30+ spor dalinda anlik bahis yapma imkani bulunuyor. Yuksek canli bahis oranlari, anlik mac istatistikleri ve canli yayin destegi ile heyecani doruklarda yasayin.",
    listTitle: "Populer Bahis Secenekleri",
    listItems: [
      { icon: Trophy, text: "Canli futbol bahisleri" },
      { icon: Trophy, text: "Basketbol bahisleri" },
      { icon: Gamepad2, text: "E-spor bahisleri (CS:GO, Dota 2, LOL)" },
      { icon: TableTennis, text: "Tenis ve voleybol bahisleri" },
      { icon: Footprints, text: "Sanal spor bahisleri" },
    ],
  },
  {
    cardTitle: "Betpipo Canli Casino",
    cardSubtitle: "En Yuksek Oranlar Sinirsiz Secenek",
    cardImage: "/images/Category_02.png",
    cardAlt: "Canli Casino",
    contentTitle: "Canli Casino Heyecani",
    contentText:
      "Evolution Gaming, Pragmatic Play Live ve Ezugi gibi dunya capinda taninmis saglayicilarla calisiyoruz. HD kalitede canli yayin, profesyonel Turkce krupiyeler ve 7/24 aktif masa secenekleriyle gercek casino deneyimini yasayin.",
    listTitle: "Populer Turkce Casino Oyunlari",
    listItems: [
      { icon: Circle, text: "Canli Rulet" },
      { icon: Diamond, text: "Blackjack" },
      { icon: Clover, text: "Baccarat" },
      { icon: Heart, text: "Poker" },
      { icon: Star, text: "Game Shows" },
    ],
  },
  {
    cardTitle: "Betpipo Slot Oyunlari",
    cardSubtitle: "Gercek Jackpot Sansi",
    cardImage: "/images/Category_03.png",
    cardAlt: "Slot Oyunlari",
    contentTitle: "En Heyecanli Slotlar",
    contentText:
      "2000+ slot oyunu ile eglence sinirsiz! Pragmatic Play, NetEnt, Play'n GO ve daha fazlasi. Sweet Bonanza, Gates of Olympus, Starburst gibi populer oyunlarla jackpot firsatlarini yakalayin.",
    listTitle: "Populer Turkce Slot Oyunlari",
    listItems: [
      { icon: Coins, text: "Jackpot slotlar" },
      { icon: Dices, text: "Megaways oyunlari" },
      { icon: Dices, text: "Klasik slot makineleri" },
      { icon: Gem, text: "Video slotlar" },
      { icon: Moon, text: "Turk temali slotlar" },
    ],
  },
]

export default function ContentSection() {
  return (
    <section
      className="py-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/BG_03.png')" }}
    >
      <div className="container border-b-2 border-primary pb-8">
        {sections.map((section, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
            <div className="relative bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/30 rounded-[20px] p-5 overflow-hidden">
              <div className="absolute top-2.5 left-2.5 w-10 h-20 bg-gradient-to-b from-primary to-transparent rounded-[20px] opacity-80" />
              <h3 className="text-white text-xl mb-1 uppercase relative z-10">{section.cardTitle}</h3>
              <p className="text-muted text-xs mb-4 relative z-10">{section.cardSubtitle}</p>
              <div className="w-full h-auto bg-gradient-to-br from-primary/20 to-primary/5 rounded-[15px] overflow-hidden">
                <Image
                  src={section.cardImage}
                  alt={section.cardAlt}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <h2 className="text-primary text-2xl md:text-3xl mb-5 uppercase">{section.contentTitle}</h2>
              <p className="text-muted mb-5 leading-relaxed">{section.contentText}</p>
              <Link
                href={affiliateLink}
                target="_blank"
                className="inline-block px-6 py-2.5 bg-transparent border-2 border-primary rounded-[20px] text-primary text-xs font-bold no-underline transition-all duration-300 hover:bg-primary hover:text-background"
              >
                HEMEN OYNA
              </Link>
              <h3 className="mt-12 text-white text-lg mb-4">{section.listTitle}</h3>
              <ul className="list-none p-0 my-5">
                {section.listItems.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center gap-2.5 mb-2.5 font-medium text-foreground">
                    <item.icon className="text-primary w-5 h-5" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
