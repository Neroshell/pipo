import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Betpipo Mobil Giriş | Android ve iOS Mobil Bahis",
  description:
    "Betpipo mobil giriş ile her yerden bahis yapın! Android ve iOS uyumlu mobil site, hızlı giriş ve kesintisiz bahis deneyimi. Mobil cihazlardan kolay erişim.",
}

export default function BetpipoMobilGirisPage() {
  const affiliateLink = "https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"

  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Betpipo Mobil Giriş</h1>
            <p>
              Betpipo mobil giriş ile her an, her yerden bahis yapın! Android ve
              iOS cihazlarınızdan hızlı ve güvenli erişim. Mobil uyumlu tasarım
              ile kesintisiz bahis deneyimi.
            </p>
            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              MOBİL GİRİŞ <i className="fa-solid fa-mobile-screen"></i>
            </a>
          </div>
        </section>

        <section className="page-content">
          <div className="container">
            <h2>Betpipo Mobil Erişim</h2>
            <p>
              Betpipo, mobil cihazlardan erişim için özel olarak optimize
              edilmiş bir platform sunmaktadır. Uygulama indirmeye gerek
              kalmadan, mobil tarayıcınız üzerinden tüm özelliklere
              erişebilirsiniz.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Responsive Tasarım</h3>
                <p>
                  Mobil cihazlara özel tasarlanmış arayüz. Her ekran boyutunda
                  mükemmel görüntü ve kullanım deneyimi.
                </p>
              </div>
              <div className="info-card">
                <h3>Hızlı Yükleme</h3>
                <p>
                  Optimize edilmiş altyapı sayesinde saniyeler içinde yüklenen
                  sayfalar. Bekleme yok, hemen oynayın.
                </p>
              </div>
              <div className="info-card">
                <h3>Tam Özellik Desteği</h3>
                <p>
                  Masaüstü sitedeki tüm özellikler mobilde de mevcut. Canlı
                  bahis, casino, para yatırma/çekme.
                </p>
              </div>
            </div>

            <h2>Mobil Giriş Nasıl Yapılır?</h2>
            <p>
              Betpipo mobil giriş yapmak son derece kolaydır. Aşağıdaki
              adımları takip ederek saniyeler içinde hesabınıza
              erişebilirsiniz:
            </p>
            <ul>
              <li>Mobil tarayıcınızı açın (Chrome, Safari, Firefox vb.)</li>
              <li>Adres çubuğuna Betpipo adresini yazın</li>
              <li>Kullanıcı adı ve şifrenizi girin</li>
              <li>&quot;Giriş Yap&quot; butonuna tıklayın</li>
              <li>Hesabınıza anında erişim sağlayın</li>
              <li>Siteyi ana ekrana ekleyerek hızlı erişim sağlayın</li>
            </ul>

            <h2>Android ve iOS Uyumu</h2>
            <p>
              Betpipo mobil sitesi hem Android hem de iOS işletim sistemleriyle
              tam uyumludur. İster Samsung, ister iPhone kullanın, sorunsuz
              bir deneyim yaşarsınız:
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Android Cihazlar</h3>
                <p>
                  Tüm Android sürümleriyle uyumlu. Chrome, Samsung Internet
                  veya diğer tarayıcılarla erişim.
                </p>
              </div>
              <div className="info-card">
                <h3>iOS Cihazlar</h3>
                <p>
                  iPhone ve iPad ile tam uyumluluk. Safari veya Chrome ile
                  kesintisiz erişim.
                </p>
              </div>
              <div className="info-card">
                <h3>Tablet Desteği</h3>
                <p>
                  Büyük ekranlı tabletlerde de mükemmel görüntü. Geniş ekran
                  deneyimi için optimize edilmiş.
                </p>
              </div>
            </div>

            <h2>Mobil Özellikler</h2>
            <p>
              Betpipo mobil sitesinde masaüstü versiyondaki tüm özellikler
              mevcuttur. Mobil cihazınızdan yapabilecekleriniz:
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Canlı Bahis</h3>
                <p>
                  Hareket halindeyken bile canlı bahis yapın. Anlık oranlar
                  ve hızlı kupon oluşturma.
                </p>
              </div>
              <div className="info-card">
                <h3>Canlı Casino</h3>
                <p>
                  Mobil cihazınızdan canlı casino masalarına katılın. HD
                  kalitede yayın ve gerçek krupiyeler.
                </p>
              </div>
              <div className="info-card">
                <h3>Para İşlemleri</h3>
                <p>
                  Mobil üzerinden para yatırma ve çekme işlemleri. Hızlı ve
                  güvenli finansal işlemler.
                </p>
              </div>
            </div>

            <h2>Güvenli Mobil Bağlantı</h2>
            <p>
              Betpipo mobil giriş, SSL şifreleme teknolojisiyle korunmaktadır.
              Tüm kişisel ve finansal bilgileriniz güvende. Mobil cihazınızdan
              güvenle işlem yapabilirsiniz.
            </p>

            <div style={{ textAlign: "center", margin: "40px 0" }}>
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Mobil Giriş
              </a>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="container">
            <h2>Mobil Giriş SSS</h2>
            <div className="faq-container">
              <div className="faq-item">
                <div className="faq-question">Uygulama indirmem gerekiyor mu?</div>
                <div className="faq-answer">
                  Hayır, Betpipo mobil tarayıcı üzerinden çalışmaktadır.
                  Uygulama indirmeye gerek yoktur.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Mobil sitede tüm özellikler var mı?</div>
                <div className="faq-answer">
                  Evet, masaüstü sitedeki tüm özellikler mobil versiyonda da
                  mevcuttur. Canlı bahis, casino, para işlemleri ve daha fazlası.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Mobil giriş güvenli mi?</div>
                <div className="faq-answer">
                  Evet, mobil site SSL şifreleme ile korunmaktadır. Tüm
                  işlemleriniz güvenli bir şekilde gerçekleştirilir.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Hangi tarayıcıları kullanabilirim?</div>
                <div className="faq-answer">
                  Chrome, Safari, Firefox, Samsung Internet ve diğer modern
                  tarayıcılarla sorunsuz çalışır.
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Ana ekrana nasıl eklerim?</div>
                <div className="faq-answer">
                  Tarayıcı menüsünden &quot;Ana ekrana ekle&quot; seçeneğini kullanarak
                  Betpipo&apos;yu uygulama gibi ana ekranınıza ekleyebilirsiniz.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Mobil Bahise Başla!</h2>
            <p>
              Betpipo mobil ile her yerden bahis yapın! Hızlı giriş, güvenli
              bağlantı ve tam özellik desteğiyle mobil bahis deneyimini yaşayın.
            </p>
            <div className="cta-buttons">
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-primary"
              >
                Mobil Giriş
              </a>
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-secondary"
              >
                Üye Ol
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
