import Image from "next/image"

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-logo">
          <Image
            src="/images/betpipo-logo.svg"
            alt="logo"
            width={200}
            height={50}
            loading="lazy"
          />
        </div>
        <div className="social-links">
          <div className="social-links-img">
            <Image
              src="/images/Anjouan-license.png"
              alt="Anjouan license"
              width={100}
              height={50}
              loading="lazy"
            />
          </div>
          <div className="social-links-img">
            <Image
              src="/images/dmca.webp"
              alt="dmca"
              width={100}
              height={50}
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <p>
        <strong>ANJOUAN GAMING LICENSE</strong>
      </p>
      <p>
        © 2025 Betpipo. Bu site, Anjouan Ticaret ve Sanayi Odası Ticaret Siciline,
        tescil edilen 3-102-928829 kayıt numarası ile Gala Entertainment
        Technologies Limitada tarafından işletilmektedir. Lisans numarası
        ALSJ-202505014-FI1, Anjouan Egaming tarafından verilmiştir. Anjouan
        Hükûmeti tarafından yetkilendirilir ve düzenlenir. Bu web sitesine
        kaydolabilmek için kullanıcıların Şartlar ve Koşulları kabul etmeleri
        gerekmektedir. Genel Şartlar ve Koşullarda bir güncelleme olduğunda, bu
        güncelleme yürürlüğe girmeden en az iki hafta önce kullanıcılara
        bildirilecektir. Mevcut kullanıcılar, bu güncellemenin yürürlüğe
        girmesinden önce, istedikleri takdirde ürün ve hizmetlerimizi kullanmayı
        durdurma hakkına sahiptirler.
      </p>
    </footer>
  )
}
