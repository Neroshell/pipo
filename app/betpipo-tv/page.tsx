import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Betpipo TV | Canlı Maç İzle, HD Spor Yayınları",
  description:
    "Betpipo TV ile canlı maç izleyin! HD kalitede futbol, basketbol ve tüm spor karşılaşmalarını ücretsiz izleyin. Canlı yayın ve anlık bahis fırsatları.",
}

export default function BetpipoTVPage() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Betpipo TV</h1>
            <p>
              Betpipo TV ile dünyanın dört bir yanından canlı spor
              karşılaşmalarını HD kalitede izleyin! Futbol, basketbol, tenis ve
              daha fazlası - tüm maçlar parmaklarınızın ucunda.
            </p>
            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              CANLI İZLE <i className="fa-solid fa-tv"></i>
            </a>
          </div>
        </section>

        <section className="page-content">
          <div className="container">
            <h2>Betpipo TV Nedir?</h2>
            <p>
              Betpipo TV, kullanıcılarına canlı spor karşılaşmalarını ücretsiz
              izleme imkanı sunan özel bir yayın platformudur. Üye olduğunuzda
              dünya genelindeki binlerce maçı HD kalitede izleyebilir, anlık
              istatistikleri takip edebilir ve canlı bahis yapabilirsiniz.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>HD Kalite Yayın</h3>
                <p>
                  Tüm maçlar yüksek çözünürlükte! Kesintisiz ve akıcı yayın
                  kalitesiyle spor heyecanını yaşayın.
                </p>
              </div>
              <div className="info-card">
                <h3>30+ Spor Dalı</h3>
                <p>
                  Futbol, basketbol, tenis, voleybol, e-spor ve daha fazlası.
                  Her spor dalından canlı yayınlar.
                </p>
              </div>
              <div className="info-card">
                <h3>Anlık İstatistikler</h3>
                <p>
                  Maç izlerken anlık istatistiklere erişin. Top hakimiyeti,
                  şut sayısı, korner ve daha fazlası.
                </p>
              </div>
            </div>

            <h2>Canlı Maç İzleme Avantajları</h2>
            <p>
              Betpipo TV ile canlı maç izlemenin birçok avantajı bulunmaktadır.
              Bahis yaparken maçı canlı izlemek, daha bilinçli kararlar vermenize
              yardımcı olur:
            </p>
            <ul>
              <li>Maçın gidişatını canlı takip edin</li>
              <li>Anlık bahis fırsatlarını yakalayın</li>
              <li>Takım formlarını gözlemleyin</li>
              <li>Sakatlık ve değişiklikleri anında görün</li>
              <li>Canlı istatistiklerle analiz yapın</li>
              <li>Mobil cihazlardan da erişim sağlayın</li>
            </ul>

            <h2>Hangi Sporları İzleyebilirsiniz?</h2>
            <p>
              Betpipo TV&apos;de dünya genelinden popüler ligler ve turnuvalar canlı
              yayınlanmaktadır:
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Futbol Yayınları</h3>
                <p>
                  Premier League, La Liga, Serie A, Bundesliga, Süper Lig,
                  Şampiyonlar Ligi ve daha fazlası.
                </p>
              </div>
              <div className="info-card">
                <h3>Basketbol Yayınları</h3>
                <p>
                  NBA, EuroLeague, BSL ve uluslararası basketbol
                  karşılaşmaları HD kalitede.
                </p>
              </div>
              <div className="info-card">
                <h3>Diğer Sporlar</h3>
                <p>
                  Tenis, voleybol, hentbol, buz hokeyi, e-spor turnuvaları
                  ve daha fazlası.
                </p>
              </div>
            </div>

            <h2>Casino Canlı Yayınları</h2>
            <p>
              Betpipo TV sadece spor yayınlarıyla sınırlı değil! Canlı casino
              masalarından da HD kalitede yayın yapılmaktadır. Profesyonel
              krupiyeler eşliğinde rulet, blackjack ve poker oynayabilirsiniz.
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
            <h2>Betpipo TV SSS</h2>
            <div className="faq-container">
              <div className="faq-item">
                <div className="faq-question">Betpipo TV ücretsiz mi?</div>
                <div className="faq-answer">
                  Evet, Betpipo üyeleri için canlı maç yayınları tamamen
                  ücretsizdir. Üye olmanız yeterlidir.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Hangi cihazlardan izleyebilirim?</div>
                <div className="faq-answer">
                  Betpipo TV masaüstü, tablet ve mobil cihazlardan erişilebilir.
                  Responsive tasarım sayesinde her ekranda mükemmel deneyim.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Yayın kalitesi nasıl?</div>
                <div className="faq-answer">
                  Tüm yayınlar HD kalitede sunulmaktadır. İnternet hızınıza göre
                  otomatik kalite ayarı yapılır.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Canlı bahis yapabilir miyim?</div>
                <div className="faq-answer">
                  Evet, maçı izlerken aynı ekrandan canlı bahis yapabilirsiniz.
                  Anlık oranlarla kazanç fırsatlarını değerlendirin.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Hangi ligler yayınlanıyor?</div>
                <div className="faq-answer">
                  Premier League, La Liga, Serie A, Bundesliga, Süper Lig,
                  Şampiyonlar Ligi başta olmak üzere dünya genelinden yüzlerce lig.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Canlı Maç İzlemeye Başla!</h2>
            <p>
              Betpipo TV ile tüm maçları HD kalitede izle, canlı bahis yap ve
              kazanmaya başla! Ücretsiz üyelik ile hemen erişim sağla.
            </p>
            <div className="cta-buttons">
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Canlı İzle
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
