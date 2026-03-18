import { useState } from 'react';
import {
  Network,
  Cable,
  Wifi,
  Wrench,
  Phone,
  Clock,
  Award,
  CheckCircle,
  MapPin,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#1a202c] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center">
              <Network className="h-8 w-8 sm:h-10 sm:w-10 text-[#ff8c00]" />
              <span className="ml-2 sm:ml-3 text-xl sm:text-2xl font-bold text-white">
                AKSU NET FİBER
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#anasayfa" className="text-gray-300 hover:text-[#ff8c00] transition-colors font-medium">
                Anasayfa
              </a>
              <a href="#hizmetler" className="text-gray-300 hover:text-[#ff8c00] transition-colors font-medium">
                Hizmetlerimiz
              </a>
              <a href="#hakkimizda" className="text-gray-300 hover:text-[#ff8c00] transition-colors font-medium">
                Hakkımızda
              </a>
              <a href="#iletisim" className="text-gray-300 hover:text-[#ff8c00] transition-colors font-medium">
                İletişim
              </a>
              <a
                href="tel:+905537707865"
                className="bg-[#ff8c00] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#e67e00] transition-all shadow-lg hover:shadow-xl"
              >
                Teklif Al
              </a>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <a
                href="#anasayfa"
                className="block text-gray-300 hover:text-[#ff8c00] transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Anasayfa
              </a>
              <a
                href="#hizmetler"
                className="block text-gray-300 hover:text-[#ff8c00] transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Hizmetlerimiz
              </a>
              <a
                href="#hakkimizda"
                className="block text-gray-300 hover:text-[#ff8c00] transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Hakkımızda
              </a>
              <a
                href="#iletisim"
                className="block text-gray-300 hover:text-[#ff8c00] transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                İletişim
              </a>
              <a
                href="tel:+905537707865"
                className="block bg-[#ff8c00] text-white px-6 py-3 rounded-lg font-semibold text-center mt-4"
              >
                Teklif Al
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="anasayfa" className="relative bg-gradient-to-br from-[#0052cc] via-[#003d99] to-[#001a4d] text-white py-20 sm:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#ff8c00] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#0052cc] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#ff8c00] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptLTE2IDBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0zMiAwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHpNMzYgNDhjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0tMTYgMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTMyIDBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0tMTYtMTZjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0tMTYgMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTMyIDBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-6 inline-block">
              <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm sm:text-base font-semibold text-[#ff8c00]">
                Türkiye'nin En İyi Fiber Optik Hizmeti
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-8 leading-tight tracking-tight">
              <span className="block mb-3">Kesintisiz</span>
              <span className="block">İletişim İçin</span>
              <span className="inline-block bg-gradient-to-r from-[#ff8c00] via-[#ffa426] to-[#ff8c00] bg-clip-text text-transparent">Güçlü Altyapı</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl mb-12 text-gray-100 leading-relaxed max-w-3xl mx-auto font-light">
              Fiber optik kablo çekimi, sonlandırma ve profesyonel altyapı çözümlerinde AKSU NET FİBER güvencesi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <a
                href="tel:+905537707865"
                className="group relative inline-flex items-center bg-[#ff8c00] text-white px-8 sm:px-14 py-5 sm:py-6 rounded-lg text-lg sm:text-xl font-bold overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,140,0,0.6)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#e67e00] to-[#ff8c00] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Phone className="mr-3 relative z-10 group-hover:scale-110 transition-transform" size={24} />
                <span className="relative z-10">Hemen Ara</span>
              </a>

              <a
                href="#hizmetler"
                className="group inline-flex items-center border-2 border-white/30 hover:border-[#ff8c00] text-white px-8 sm:px-12 py-5 sm:py-6 rounded-lg text-lg sm:text-xl font-bold transition-all duration-300"
              >
                <span>Hizmetlerimiz</span>
                <svg className="ml-3 w-6 h-6 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>

            <div className="mt-16 sm:mt-20 grid grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#ff8c00] mb-2">500+</div>
                <p className="text-sm sm:text-base text-gray-300">Tamamlanan Proje</p>
              </div>
              <div className="text-center border-l border-r border-white/10">
                <div className="text-3xl sm:text-4xl font-bold text-[#ff8c00] mb-2">15+</div>
                <p className="text-sm sm:text-base text-gray-300">Yıllık Deneyim</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#ff8c00] mb-2">7/24</div>
                <p className="text-sm sm:text-base text-gray-300">Teknik Destek</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="hizmetler" className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a202c] mb-4">
              Hizmetlerimiz
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Profesyonel ekipman ve deneyimli kadromuzla fiber optik altyapı çözümleri sunuyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-t-4 border-[#0052cc]">
              <div className="bg-[#0052cc] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Network className="text-white" size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a202c] mb-4">
                Altyapı Kurulumu
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Yer altı ve bina içi fiber hat kurulumu ile güvenli ve dayanıklı altyapı.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-t-4 border-[#ff8c00]">
              <div className="bg-[#ff8c00] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Cable className="text-white" size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a202c] mb-4">
                Kablo Çekimi
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Profesyonel ekipmanlarla hasarsız kablolama ve hızlı montaj hizmeti.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-t-4 border-[#0052cc]">
              <div className="bg-[#0052cc] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Wifi className="text-white" size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a202c] mb-4">
                Fiber Sonlandırma
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Füzyon ek cihazları ile kayıpsız bağlantı sonlandırma ve kalite garantisi.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-t-4 border-[#ff8c00]">
              <div className="bg-[#ff8c00] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="text-white" size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a202c] mb-4">
                Bağlantı Testi
              </h3>
              <p className="text-gray-600 leading-relaxed">
                OTDR testleri ve detaylı performans raporlama ile hatasız kurulum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="hakkimizda" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a202c] mb-4">
              Neden AKSU NET FİBER?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Sektördeki deneyimimiz ve müşteri memnuniyeti odaklı yaklaşımımızla fark yaratıyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#0052cc] to-[#003d99] w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Clock className="text-white" size={40} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a202c] mb-4">
                7/24 Teknik Destek
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Her an yanınızdayız. Acil durumlar için kesintisiz destek hizmeti sunuyoruz.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-[#ff8c00] to-[#e67e00] w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Award className="text-white" size={40} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a202c] mb-4">
                Profesyonel Ekipman
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Son teknoloji fiber optik ekipmanları ile en kaliteli hizmeti sağlıyoruz.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-[#0052cc] to-[#003d99] w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <CheckCircle className="text-white" size={40} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a202c] mb-4">
                Zamanında Teslimat
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Planlanan sürede tamamlanan projeler ve müşteri memnuniyeti garantisi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a202c] mb-4">
              İletişime Geçin
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Projeniz için hemen teklif alın veya detaylı bilgi için bizimle iletişime geçin
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0052cc] to-[#003d99] rounded-2xl shadow-2xl p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="text-white">
                <h3 className="text-2xl sm:text-3xl font-bold mb-8">
                  Hızlı İletişim
                </h3>

                <div className="space-y-6">
                  <a
                    href="tel:+905537707865"
                    className="flex items-center group hover:translate-x-2 transition-transform"
                  >
                    <div className="bg-[#ff8c00] p-4 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                      <Phone size={28} />
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm">Telefon</p>
                      <p className="text-xl sm:text-2xl font-bold">0553 770 78 65</p>
                    </div>
                  </a>

                  <div className="flex items-center">
                    <div className="bg-[#ff8c00] p-4 rounded-lg mr-4">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm">Hizmet Bölgesi</p>
                      <p className="text-xl sm:text-2xl font-bold">Türkiye Geneli</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-lg leading-relaxed">
                    Fiber optik altyapı projeleriniz için profesyonel çözümler sunuyoruz.
                    İletişime geçin, size özel teklif hazırlayalım.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#1a202c] mb-6">
                  Teklif Formu
                </h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0052cc] focus:outline-none transition-colors"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0052cc] focus:outline-none transition-colors"
                      placeholder="0xxx xxx xx xx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hizmet Türü
                    </label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0052cc] focus:outline-none transition-colors">
                      <option>Altyapı Kurulumu</option>
                      <option>Kablo Çekimi</option>
                      <option>Fiber Sonlandırma</option>
                      <option>Bağlantı Testi</option>
                      <option>Diğer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mesajınız
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0052cc] focus:outline-none transition-colors resize-none"
                      placeholder="Proje detaylarınızı yazın..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#ff8c00] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#e67e00] transition-colors shadow-lg hover:shadow-xl"
                  >
                    Teklif Gönder
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a202c] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Network className="h-8 w-8 text-[#ff8c00]" />
                <span className="ml-2 text-xl font-bold">AKSU NET FİBER</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Fiber optik altyapı çözümlerinde güvenilir iş ortağınız.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Hızlı Bağlantılar</h4>
              <ul className="space-y-2">
                <li><a href="#anasayfa" className="text-gray-400 hover:text-[#ff8c00] transition-colors">Anasayfa</a></li>
                <li><a href="#hizmetler" className="text-gray-400 hover:text-[#ff8c00] transition-colors">Hizmetlerimiz</a></li>
                <li><a href="#hakkimizda" className="text-gray-400 hover:text-[#ff8c00] transition-colors">Hakkımızda</a></li>
                <li><a href="#iletisim" className="text-gray-400 hover:text-[#ff8c00] transition-colors">İletişim</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Hizmetlerimiz</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Altyapı Kurulumu</li>
                <li>Kablo Çekimi</li>
                <li>Fiber Sonlandırma</li>
                <li>Bağlantı Testi</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">İletişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Tel: 0553 770 78 65</li>
                <li>7/24 Hizmet</li>
                <li>Türkiye Geneli</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2026 AKSU NET FİBER - Tüm Hakları Saklıdır.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/905537707865?text=Merhaba,%20fiber%20altyapı%20hizmetiniz%20hakkında%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 sm:p-5 rounded-full shadow-2xl hover:scale-110 transition-all z-50 animate-pulse hover:animate-none"
        aria-label="WhatsApp ile iletişime geç"
      >
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;
