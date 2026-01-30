import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <h1>Betpipo Kazancın Yeni Adresi!</h1>
                <p>
                  Betpipo Türkiye&apos;nin en yüksek oranlı bahis ve casino platformu
                  olarak kullanıcılarına güvenli, hızlı ve kazançlı bir deneyim
                  sunuyor. Canlı bahis heyecanından slot oyunlarına, canlı casino
                  masalarından sanal bahislere kadar geniş oyun yelpazesiyle
                  sektörün öncü platformlarından biri olmayı başardı.
                </p>
              </div>
              <div className="hero-image">
                <Image
                  src="/images/hero_Image.png"
                  alt="Hero Image"
                  width={500}
                  height={400}
                  priority
                />
              </div>
            </div>
            <div className="hero-logo">
              <Image
                src="/images/betpipo-logo.svg"
                alt="logo"
                width={300}
                height={75}
              />
            </div>
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              BETPİPO İLE KAZANMAYA BAŞLA <i className="fa-solid fa-play fa-beat"></i>
            </a>
          </div>
        </section>

        <section className="features-grid container">
          <div className="feature-card">
            <h3>Her yatırımda limitsiz zafer!</h3>
            <p>Betpipo Kazanç</p>
            <div className="feature-image">
              <Image src="/images/Bonus_01.png" alt="Yatırıma" width={300} height={200} loading="lazy" />
            </div>
          </div>
          <div className="feature-card">
            <h3>Spor bahislerinde %100 güç!</h3>
            <p>Betpipo Bahis</p>
            <div className="feature-image">
              <Image src="/images/Bonus_02.png" alt="Hoşgeldin Bonusu" width={300} height={200} loading="lazy" />
            </div>
          </div>
          <div className="feature-card">
            <h3>Bonuslarla durmadan kazan!</h3>
            <p>Betpipo Bonusu</p>
            <div className="feature-image">
              <Image src="/images/Bonus_03.png" alt="Bonusta" width={300} height={200} loading="lazy" />
            </div>
          </div>
          <div className="feature-card">
            <h3>Kazancını saniyede çek!</h3>
            <p>Betpipo Ödeme</p>
            <div className="feature-image">
              <Image src="/images/Bonus_04.png" alt="Sınırsız Çekim" width={300} height={200} loading="lazy" />
            </div>
          </div>
          <div className="feature-card">
            <h3>Casino&apos;da efsane başlangıç!</h3>
            <p>Betpipo Casino</p>
            <div className="feature-image">
              <Image src="/images/Bonus_05.png" alt="Casino" width={300} height={200} loading="lazy" />
            </div>
          </div>
          <div className="feature-card">
            <h3>Muhteşem ödüller kapıda!</h3>
            <p>Betpipo Çekiliş</p>
            <div className="feature-image">
              <Image src="/images/Bonus_06.png" alt="Çekiliş" width={300} height={200} loading="lazy" />
            </div>
          </div>
        </section>

        <section className="content-section">
          <div className="features-bonus container">
            <div className="content-row">
              <div className="content-card">
                <h3>Betpipo Canlı Bahis</h3>
                <p>En Yüksek Oranlar Sınırsız Seçenek</p>
                <div className="content-image">
                  <Image src="/images/Category_01.png" alt="Canlı Bahis" width={400} height={300} loading="lazy" />
                </div>
              </div>
              <div className="content-text">
                <h2>Betpipo Canlı Bahisler</h2>
                <p>
                  Betpipo canlı bahis platformunda futbol, basketbol, tenis,
                  voleybol ve e-spor dahil 30+ spor dalında anlık bahis yapma
                  imkanı bulunuyor. Yüksek canlı bahis oranları, anlık maç
                  istatistikleri ve canlı yayın desteği ile heyecanı doruklarda
                  yaşayın.
                </p>
                <a
                  href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-more"
                >
                  HEMEN OYNA
                </a>
                <h3>Popüler Bahis Seçenekleri</h3>
                <ul className="bet-list">
                  <li><i className="fa-solid fa-futbol sport-icon"></i> Canlı futbol bahisleri</li>
                  <li><i className="fa-solid fa-basketball-ball sport-icon"></i> Basketbol bahisleri</li>
                  <li><i className="fa-solid fa-gamepad sport-icon"></i> E-spor bahisleri (CS:GO, Dota 2, LOL)</li>
                  <li><i className="fa-solid fa-table-tennis-paddle-ball sport-icon"></i> Tenis ve voleybol bahisleri</li>
                  <li><i className="fa-solid fa-running sport-icon"></i> Sanal spor bahisleri</li>
                </ul>
              </div>
            </div>

            <div className="content-row">
              <div className="content-card">
                <h3>Betpipo Canlı Casino</h3>
                <p>En Yüksek Oranlar Sınırsız Seçenek</p>
                <div className="content-image">
                  <Image src="/images/Category_02.png" alt="Canlı Casino" width={400} height={300} loading="lazy" />
                </div>
              </div>
              <div className="content-text">
                <h2>Canlı Casino Heyecanı</h2>
                <p>
                  Evolution Gaming, Pragmatic Play Live ve Ezugi gibi dünya
                  çapında tanınmış sağlayıcılarla çalışıyoruz. HD kalitede canlı
                  yayın, profesyonel Türkçe krupiyeler ve 7/24 aktif masa
                  seçenekleriyle gerçek casino deneyimini yaşayın.
                </p>
                <a
                  href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-more"
                >
                  HEMEN OYNA
                </a>
                <h3>Popüler Türkçe Casino Oyunları</h3>
                <ul className="bet-list">
                  <li><i className="fa-solid fa-circle-notch sport-icon"></i> Canlı Rulet</li>
                  <li><i className="fa-solid fa-diamond sport-icon"></i> Blackjack</li>
                  <li><i className="fa-solid fa-clover sport-icon"></i> Baccarat</li>
                  <li><i className="fa-solid fa-heart sport-icon"></i> Poker</li>
                  <li><i className="fa-solid fa-star sport-icon"></i> Game Shows</li>
                </ul>
              </div>
            </div>

            <div className="content-row">
              <div className="content-card">
                <h3>Betpipo Slot Oyunları</h3>
                <p>Gerçek Jackpot Şansı</p>
                <div className="content-image">
                  <Image src="/images/Category_03.png" alt="Slot Oyunları" width={400} height={300} loading="lazy" />
                </div>
              </div>
              <div className="content-text">
                <h2>En Heyecanlı Slotlar</h2>
                <p>
                  2000+ slot oyunu ile eğlence sınırsız! Pragmatic Play, NetEnt,
                  Play&apos;n GO ve daha fazlası. Sweet Bonanza, Gates of Olympus,
                  Starburst gibi popüler oyunlarla jackpot fırsatlarını yakalayın.
                </p>
                <a
                  href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-more"
                >
                  HEMEN OYNA
                </a>
                <h3>Popüler Türkçe Slot Oyunları</h3>
                <ul className="bet-list">
                  <li><i className="fa-solid fa-coins sport-icon"></i> Jackpot slotlar</li>
                  <li><i className="fa-solid fa-dice-six sport-icon"></i> Megaways oyunları</li>
                  <li><i className="fa-solid fa-chess-board sport-icon"></i> Klasik slot makineleri</li>
                  <li><i className="fa-solid fa-gem sport-icon"></i> Video slotlar</li>
                  <li><i className="fa-solid fa-moon sport-icon"></i> Türk temalı slotlar</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="why-betpipo-section">
          <div className="container">
            <h2>Neden Betpipo?</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <span className="benefit-icon">⭐</span>
                <span className="benefit-text">Yüksek bahis oranları</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">💰</span>
                <span className="benefit-text">Cömert bonus kampanyaları</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">⚡</span>
                <span className="benefit-text">Hızlı para çekme işlemleri</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎰</span>
                <span className="benefit-text">2000+ oyun seçeneği</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📱</span>
                <span className="benefit-text">Mobil uyumlu platform</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🛡️</span>
                <span className="benefit-text">Güvenli ödeme altyapısı</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎯</span>
                <span className="benefit-text">Kullanıcı dostu arayüz</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📞</span>
                <span className="benefit-text">7/24 canlı destek</span>
              </div>
            </div>
          </div>
        </section>

        <section className="registration-section">
          <div className="container">
            <h2>Betpipo&apos;ya Nasıl Üye Olunur?</h2>
            <p>3 Kolay Adımda Üyelik ve %100 Hoşgeldin Bonusu</p>
            <div className="registration-steps">
              <div className="step-card">
                <span className="step-number">1</span>
                <h3>Kayıt Ol</h3>
                <p>Ana sayfada &quot;Üye Ol&quot; butonuna tıklayın ve gerekli bilgileri eksiksiz doldurun.</p>
              </div>
              <div className="step-card">
                <span className="step-number">2</span>
                <h3>İlk Yatırım</h3>
                <p>Minimum 100 TL yatırım yapın ve %100 hoşgeldin bonusunuzu aktif edin.</p>
              </div>
              <div className="step-card">
                <span className="step-number">3</span>
                <h3>Bonus Al & Oyna</h3>
                <p>Maksimum 2.500 TL bonusla oyunlara başlayın. Çevrim şartı sadece 10x!</p>
              </div>
            </div>
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-primary"
            >
              HEMEN KATIL
            </a>
          </div>
        </section>

        <section className="statistics-section">
          <div className="container">
            <h2>Betpipo İstatistikleri</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">2000+</div>
                <div className="stat-label">Slot Oyunu</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">200+</div>
                <div className="stat-label">Canlı Casino Masası</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">30+</div>
                <div className="stat-label">Spor Dalı</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">%100</div>
                <div className="stat-label">Hoşgeldin Bonusu</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5dk</div>
                <div className="stat-label">Ortalama Çekim Süresi</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50.000+</div>
                <div className="stat-label">Aktif Kullanıcı</div>
              </div>
            </div>
          </div>
        </section>

        <section className="payment-methods-section">
          <div className="container">
            <h2>Hızlı ve Güvenli Ödeme Yöntemleri</h2>
            <p>
              Betpipo, kullanıcılarına çeşitli ödeme seçenekleriyle hızlı işlem
              imkanı sunuyor. Anında para yatırma, 5 dakikada hızlı çekim ve
              güvenli ödeme altyapısı ile kazançlarınıza kolayca ulaşın.
            </p>
            <div className="payment-features">
              <div className="payment-feature">Anında para yatırma</div>
              <div className="payment-feature">5 dakikada hızlı çekim</div>
              <div className="payment-feature">Güvenli ödeme altyapısı (SSL sertifikalı)</div>
              <div className="payment-feature">Banka havalesi, papara, cepbank</div>
              <div className="payment-feature">Kripto para desteği</div>
              <div className="payment-feature">Minimum yatırım: 50 TL</div>
              <div className="payment-feature">7/24 çekim talebi</div>
              <div className="payment-feature">Sınırsız çekim hakkı</div>
            </div>
          </div>
        </section>

        <div className="whole-section">
          <section className="sports-section">
            <div className="container">
              <h2>En Yüksek Oranlar İle</h2>
              <h3>En Heyecanlı Bahisler Sizi Bekliyor!</h3>
              <div className="sports-logos">
                <div className="sport-logo">
                  <Image src="/images/Football_Premier League.png" alt="Premier League" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Laliga.png" alt="La Liga" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Ligue1.png" alt="Ligue 1" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Premier League.png" alt="Serie A" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Euroleague.png" alt="Süper Lig" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Champions League.png" alt="Champions League" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Bundesliga.png" alt="Bundesliga" width={80} height={80} loading="lazy" />
                </div>
                <div className="sport-logo">
                  <Image src="/images/Football_Europa League.png" alt="Europa League" width={80} height={80} loading="lazy" />
                </div>
              </div>
            </div>
          </section>

          <section className="financial-section">
            <div className="container">
              <h2>En Hızlı Finansal İşlemler,</h2>
              <h3>En Güvenilir Sağlayıcılar</h3>
              <div className="payment-grid">
                <div className="image-wrapper"><Image src="/images/logos/amatic.png" alt="Amatic" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/amusnet.png" alt="Amusnet" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/betgames-tv.png" alt="Betgames TV" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/evolution-gaming.png" alt="Evolution Gaming" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/habanero.png" alt="Habanero" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/netent.png" alt="NetEnt" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/pragmatic-play.png" alt="Pragmatic Play" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/quickspin.png" alt="Quickspin" width={100} height={50} loading="lazy" /></div>
                <div className="image-wrapper"><Image src="/images/logos/wazdan.png" alt="Wazdan" width={100} height={50} loading="lazy" /></div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <section className="faq-section">
        <div className="container">
          <h2>Sıkça Sorulan Sorular</h2>
          <div className="faq-container">
            <div className="faq-item">
              <div className="faq-question">Betpipo güvenilir mi?</div>
              <div className="faq-answer">
                Evet, Betpipo Betconstruct altyapısı ve lisanslı oyun
                sağlayıcılarıyla güvenli hizmet sunmaktadır. SSL şifreleme
                teknolojisi ile tüm işlemleriniz korunmaktadır.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Betpipo bonus çevrim şartı nedir?</div>
              <div className="faq-answer">
                İlk yatırım bonusunda 10x çevrim şartı bulunmaktadır. Bu,
                sektördeki en avantajlı çevrim şartlarından biridir.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Para çekme işlemi ne kadar sürer?</div>
              <div className="faq-answer">
                Ortalama çekim süresi 5-15 dakika arasındadır. 7/24 çekim talebi
                oluşturabilir ve sınırsız çekim hakkından yararlanabilirsiniz.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Minimum yatırım tutarı nedir?</div>
              <div className="faq-answer">
                Minimum yatırım tutarı 50 TL&apos;dir. İlk yatırım bonusu için minimum
                100 TL yatırım yapmanız gerekmektedir.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Mobil uygulaması var mı?</div>
              <div className="faq-answer">
                Betpipo mobil tarayıcı üzerinden sorunsuz çalışmaktadır. iOS ve
                Android cihazlarda responsive tasarım ile mükemmel performans
                sunmaktadır.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Hangi ödeme yöntemlerini kullanabilirim?</div>
              <div className="faq-answer">
                Banka havalesi, Papara, Cepbank, kripto para ve daha birçok ödeme
                yöntemi ile anında yatırım yapabilir ve hızlı çekim
                gerçekleştirebilirsiniz.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Hemen Betpipo&apos;ya Katıl, Kazanmaya Başla!</h2>
          <p>
            Türkiye&apos;nin en güvenilir bahis ve casino platformu Betpipo&apos;da
            yerinizi alın. Yüksek oranlar, cömert bonuslar ve hızlı ödemelerle
            kazanç fırsatlarını kaçırmayın!
          </p>
          <div className="cta-buttons">
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-primary"
            >
              Hemen Üye Ol
            </a>
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-secondary"
            >
              %100 Bonus Al
            </a>
            <a
              href="https://www.affiliatepipo5.com/affiliates/?btag=2512890_l369512"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-secondary"
            >
              Canlı Destek
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
