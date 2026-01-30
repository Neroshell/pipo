import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Betpipo Spor Bahisleri | Yüksek Oranlar, Canlı Bahis",
  description:
    "Betpipo spor bahisleri ile en yüksek oranlarla kazanın! Futbol, basketbol, tenis ve 30+ spor dalında canlı bahis. Anlık oranlar ve geniş bahis seçenekleri.",
}

export default function BetpipoSporBahisleriPage() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Betpipo Spor Bahisleri</h1>
            <p>
              Betpipo spor bahisleri ile Türkiye&apos;nin en yüksek oranlarıyla
              kazanın! 30+ spor dalında canlı bahis, pre-match bahisler ve
              özel bahis seçenekleri sizi bekliyor.
            </p>
            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              BAHİS YAP <i className="fa-solid fa-futbol"></i>
            </a>
          </div>
        </section>

        <section className="page-content">
          <div className="container">
            <h2>Betpipo Spor Bahis Seçenekleri</h2>
            <p>
              Betpipo, kullanıcılarına geniş bir spor bahis yelpazesi
              sunmaktadır. Futboldan basketbola, tenisten e-spora kadar
              dünya genelindeki tüm popüler spor dallarında bahis
              yapabilirsiniz.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Futbol Bahisleri</h3>
                <p>
                  Süper Lig, Premier League, La Liga, Serie A, Bundesliga ve
                  dünya genelindeki tüm liglerde yüksek oranlarla bahis yapın.
                </p>
              </div>
              <div className="info-card">
                <h3>Basketbol Bahisleri</h3>
                <p>
                  NBA, EuroLeague, BSL ve uluslararası basketbol maçlarında
                  canlı ve pre-match bahis seçenekleri.
                </p>
              </div>
              <div className="info-card">
                <h3>Tenis Bahisleri</h3>
                <p>
                  Grand Slam turnuvaları, ATP ve WTA maçlarında set bazlı,
                  maç bazlı ve özel bahis seçenekleri.
                </p>
              </div>
              <div className="info-card">
                <h3>E-Spor Bahisleri</h3>
                <p>
                  CS:GO, Dota 2, League of Legends ve Valorant turnuvalarında
                  canlı bahis fırsatları.
                </p>
              </div>
              <div className="info-card">
                <h3>Voleybol Bahisleri</h3>
                <p>
                  Sultanlar Ligi, CEV Şampiyonlar Ligi ve uluslararası
                  voleybol maçlarında bahis yapın.
                </p>
              </div>
              <div className="info-card">
                <h3>Sanal Sporlar</h3>
                <p>
                  7/24 sanal futbol, basketbol ve at yarışı bahisleri ile
                  kesintisiz bahis deneyimi.
                </p>
              </div>
            </div>

            <h2>Canlı Bahis Avantajları</h2>
            <p>
              Betpipo canlı bahis platformu, maç devam ederken bahis yapma
              imkanı sunuyor. Anlık değişen oranlar ve geniş bahis
              seçenekleriyle kazanç fırsatlarını artırın:
            </p>
            <ul>
              <li>Anlık oran güncellemeleri</li>
              <li>Maç içi istatistikler</li>
              <li>Canlı yayın desteği (Betpipo TV)</li>
              <li>Hızlı bahis kuponu oluşturma</li>
              <li>Nakit çıkış (Cash Out) özelliği</li>
              <li>Kombine ve sistem bahis seçenekleri</li>
            </ul>

            <h2>Popüler Bahis Marketleri</h2>
            <p>
              Betpipo&apos;da her maç için yüzlerce farklı bahis marketi
              bulunmaktadır. En popüler bahis seçenekleri:
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Maç Sonucu</h3>
                <p>
                  1X2, çifte şans ve beraberlikte iade seçenekleriyle maç
                  sonucuna bahis yapın.
                </p>
              </div>
              <div className="info-card">
                <h3>Alt/Üst Gol</h3>
                <p>
                  Maçta atılacak toplam gol sayısına bahis. 0.5&apos;ten 6.5&apos;e
                  kadar geniş seçenekler.
                </p>
              </div>
              <div className="info-card">
                <h3>Handikap Bahisleri</h3>
                <p>
                  Asya handikap ve Avrupa handikap seçenekleriyle daha yüksek
                  oranlarla kazanın.
                </p>
              </div>
            </div>

            <h2>Yüksek Oranlar Garantisi</h2>
            <p>
              Betpipo, sektördeki en yüksek bahis oranlarını sunmaktadır.
              Özellikle popüler liglerde ve büyük maçlarda rakipsiz oranlarla
              kazancınızı maksimuma çıkarın.
            </p>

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
            <h2>Spor Bahisleri SSS</h2>
            <div className="faq-container">
              <div className="faq-item">
                <div className="faq-question">Minimum bahis tutarı nedir?</div>
                <div className="faq-answer">
                  Betpipo&apos;da minimum bahis tutarı 1 TL&apos;dir. Düşük bütçelerle
                  de bahis yapabilirsiniz.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Kombine bahis nasıl yapılır?</div>
                <div className="faq-answer">
                  Birden fazla maçı kuponunuza ekleyerek kombine bahis
                  oluşturabilirsiniz. Oranlar çarpılarak toplam oran belirlenir.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Cash Out nedir?</div>
                <div className="faq-answer">
                  Maç bitmeden kuponunuzu nakit olarak kapatma özelliğidir.
                  Kazanç garantilemek veya kaybı minimize etmek için kullanılır.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Canlı bahis oranları nasıl belirlenir?</div>
                <div className="faq-answer">
                  Canlı bahis oranları maçın gidişatına göre anlık olarak
                  güncellenir. Gol, kart, korner gibi olaylar oranları etkiler.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Hangi liglerde bahis yapabilirim?</div>
                <div className="faq-answer">
                  Süper Lig, Premier League, La Liga, Serie A, Bundesliga,
                  Şampiyonlar Ligi dahil dünya genelinden 500+ lig ve turnuva.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Spor Bahislerine Başla!</h2>
            <p>
              Betpipo&apos;nun yüksek oranları ve geniş bahis seçenekleriyle
              kazanmaya başlayın! Hemen üye olun ve ilk yatırım bonusunuzu alın.
            </p>
            <div className="cta-buttons">
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Bahis Yap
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
