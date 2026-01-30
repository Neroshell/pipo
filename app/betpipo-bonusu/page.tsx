import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Betpipo Bonusu | %100 Hoşgeldin Bonusu ve Güncel Kampanyalar",
  description:
    "Betpipo bonusu ile kazancınızı katlayın! %100 hoşgeldin bonusu, ilk yatırım bonusu ve özel kampanyalar. Düşük çevrim şartlarıyla bonus fırsatlarını kaçırmayın.",
}

export default function BetpipoBonusuPage() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Betpipo Bonusu</h1>
            <p>
              Betpipo hoşgeldin bonusu ile kazancınızı ikiye katlayın! Türkiye&apos;nin
              en avantajlı bonus kampanyaları ve düşük çevrim şartlarıyla bahis
              ve casino deneyiminizi en üst seviyeye çıkarın.
            </p>
            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              BONUS AL <i className="fa-solid fa-gift"></i>
            </a>
          </div>
        </section>

        <section className="page-content">
          <div className="container">
            <h2>Betpipo Hoşgeldin Bonusu</h2>
            <p>
              Betpipo&apos;ya yeni üye olan kullanıcılar için sunulan %100 hoşgeldin
              bonusu, ilk yatırımınızı ikiye katlama fırsatı sunuyor. Minimum 100
              TL yatırım ile maksimum 2.500 TL bonus kazanabilir ve bahis
              keyfinizi artırabilirsiniz.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>%100 İlk Yatırım Bonusu</h3>
                <p>
                  İlk yatırımınıza %100 bonus! 100 TL yatırın, 200 TL ile
                  oynamaya başlayın. Maksimum bonus tutarı 2.500 TL&apos;dir.
                </p>
              </div>
              <div className="info-card">
                <h3>Sadece 10x Çevrim Şartı</h3>
                <p>
                  Sektörün en düşük çevrim şartlarından biri! Bonus tutarının
                  sadece 10 katı çevrim ile kazancınızı çekebilirsiniz.
                </p>
              </div>
              <div className="info-card">
                <h3>Anında Bonus Aktivasyonu</h3>
                <p>
                  Yatırımınız onaylandıktan hemen sonra bonusunuz otomatik
                  olarak hesabınıza tanımlanır. Bekleme yok!
                </p>
              </div>
            </div>

            <h2>Bonus Şartları ve Koşulları</h2>
            <p>
              Betpipo bonusu kullanırken dikkat etmeniz gereken basit kurallar
              bulunmaktadır. Bu şartlar, sektördeki en kullanıcı dostu
              koşullar arasındadır:
            </p>
            <ul>
              <li>Minimum yatırım tutarı: 100 TL</li>
              <li>Maksimum bonus tutarı: 2.500 TL</li>
              <li>Çevrim şartı: Bonus tutarının 10 katı</li>
              <li>Çevrim süresi: 30 gün</li>
              <li>Tüm spor bahislerinde geçerli</li>
              <li>Canlı bahis ve pre-match bahislerde kullanılabilir</li>
            </ul>

            <h2>Neden Betpipo Bonusu Tercih Edilmeli?</h2>
            <p>
              Betpipo, kullanıcılarına sunduğu cömert bonuslar ve düşük çevrim
              şartlarıyla sektörde öne çıkıyor. Diğer platformlara kıyasla
              Betpipo bonusu şu avantajları sunuyor:
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Düşük Çevrim Şartı</h3>
                <p>
                  Rakiplerin 20x-30x çevrim şartlarına karşılık, Betpipo sadece
                  10x çevrim ile kazancınızı çekmenize olanak tanıyor.
                </p>
              </div>
              <div className="info-card">
                <h3>Yüksek Bonus Limiti</h3>
                <p>
                  2.500 TL&apos;ye kadar bonus kazanma şansı! Yüksek yatırım
                  yapanlar için ideal bonus fırsatı.
                </p>
              </div>
              <div className="info-card">
                <h3>Geniş Kullanım Alanı</h3>
                <p>
                  Bonusunuzu spor bahislerinde, canlı bahislerde ve casino
                  oyunlarında kullanabilirsiniz.
                </p>
              </div>
            </div>

            <div style={{ textAlign: "center", margin: "40px 0" }}>
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Betpipo ile Hemen Kazan
              </a>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="container">
            <h2>Betpipo Bonus SSS</h2>
            <div className="faq-container">
              <div className="faq-item">
                <div className="faq-question">Betpipo hoşgeldin bonusu nasıl alınır?</div>
                <div className="faq-answer">
                  Üye olduktan sonra minimum 100 TL yatırım yapmanız yeterlidir.
                  Bonusunuz otomatik olarak hesabınıza tanımlanır.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Bonus çevrim şartı nedir?</div>
                <div className="faq-answer">
                  Betpipo bonusu için çevrim şartı sadece 10x&apos;tir. Yani 100 TL
                  bonus aldıysanız, 1.000 TL değerinde bahis yapmanız gerekmektedir.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Bonus ile kazanılan para çekilebilir mi?</div>
                <div className="faq-answer">
                  Evet, çevrim şartını tamamladıktan sonra kazançlarınızı
                  dilediğiniz zaman çekebilirsiniz.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Birden fazla bonus alabilir miyim?</div>
                <div className="faq-answer">
                  Hoşgeldin bonusu sadece bir kez alınabilir. Ancak Betpipo
                  düzenli olarak yatırım bonusları ve özel kampanyalar sunmaktadır.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Bonus süresi ne kadar?</div>
                <div className="faq-answer">
                  Bonusunuzu 30 gün içinde çevirmeniz gerekmektedir. Bu süre
                  içinde çevrim şartını tamamlamazsanız bonus iptal edilir.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Betpipo Bonusunu Kaçırma!</h2>
            <p>
              Hemen üye ol, ilk yatırımına %100 bonus kazan ve kazanmaya başla!
              Sektörün en düşük çevrim şartlarıyla bonus fırsatını değerlendir.
            </p>
            <div className="cta-buttons">
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Bonus Al
              </a>
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-secondary"
              >
                Giriş Yap
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
