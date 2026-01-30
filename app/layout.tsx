import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "@/app/globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Betpipo | Canlı Bahis, Casino ve Slot Oyunları %100 Bonus",
  description:
    "Betpipo'da canlı bahis, casino ve slot oyunlarıyla kazanın! %100 hoşgeldin bonusu, hızlı çekim ve 7/24 destek. Güvenli bahis deneyimi sizi bekliyor.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="canonical" href="https://www.xn--betppo-ewa.com" />
      </head>
      <body className={`${poppins.variable} font-sans`}>{children}</body>
    </html>
  )
}
