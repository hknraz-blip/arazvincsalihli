import { Button } from "@/components/ui/button";
import { Phone, MapPin, CheckCircle, Truck, Clock, Shield, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useSEO } from "@/hooks/useSEO";

declare function gtagSendEvent(url: string): false;
const trackCall = () => { if (typeof gtagSendEvent === "function") gtagSendEvent("tel:05444513341"); };

export default function LocationSarigol() {
  const [, navigate] = useLocation();
  useSEO({
    title: "Sarıgöl Vinç Kiralama | Hiab, Sepetli & Mobil Vinç | Araz Vinç – 7/24",
    description: "Sarıgöl'de 55 tonluk Hiab vinç, sepetli vinç ve mobil vinç kiralama. Bağ tesisleri, tarımsal depolar, inşaat ve acil kurtarma. ~25 dk ulaşım. Tel: 0544 451 33 41",
    canonical: "https://arazvincsalihli.com/sarigol-vinc-kiralama",
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Sarıgöl Vinç Kiralama",
            provider: {
              "@type": "LocalBusiness",
              name: "Araz Vinç Salihli",
              telephone: "+905444513341",
              url: "https://arazvincsalihli.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gaziler, 584. Sokak No:24",
                addressLocality: "Salihli",
                addressRegion: "Manisa",
                postalCode: "45300",
                addressCountry: "TR",
              },
            },
            areaServed: { "@type": "City", name: "Sarıgöl" },
            description: "Sarıgöl ve köylerinde 7/24 sepetli vinç, 55 tonluk Hiab ve mobil vinç kiralama, tarımsal tesis ve inşaat kaldırma hizmetleri.",
            url: "https://arazvincsalihli.com/sarigol-vinc-kiralama",
          }),
        }}
      />

      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors">
              <span className="font-medium">← Ana Sayfa</span>
            </button>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
              <a href="/" className="hover:text-orange-600">Ana Sayfa</a>
              <span>/</span>
              <span className="text-orange-600">Sarıgöl Vinç Kiralama</span>
            </div>
            <a href="tel:05444513341" onClick={trackCall}>
              <Button className="bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg">
                <Phone className="h-4 w-4 mr-2" />Hemen Ara
              </Button>
            </a>
          </nav>
        </div>
      </header>

      <section className="pt-24 min-h-[55vh] flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl text-white">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-orange-400" />
              <span className="text-orange-300 font-medium">Sarıgöl · Manisa · ~25 Dakika Ulaşım</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Sarıgöl <span className="text-transparent bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text">Vinç</span> Kiralama
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Sarıgöl merkez ve tüm mahallelerinde bağ tesisleri, soğuk hava depoları, prefabrik yapılar, dış cephe işleri ve acil araç kurtarma için 7/24 profesyonel vinç hizmeti.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:05444513341" onClick={trackCall}>
                <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg">
                  <Phone className="h-5 w-5 mr-2" />0544 451 33 41
                </Button>
              </a>
              <a
                href="https://wa.me/905444513341?text=Merhaba%2C%20Sar%C4%B1g%C3%B6l%20i%C3%A7in%20vin%C3%A7%20kiralama%20fiyat%C4%B1%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg">
                  <MessageCircle className="h-5 w-5 mr-2" />WhatsApp Teklif
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sarıgöl'de Sunduğumuz Vinç Hizmetleri</h2>
          <p className="text-gray-600 mb-10 max-w-3xl leading-relaxed">
            Üzüm bağları, paketleme tesisleri ve hızla gelişen tarımsal depolama altyapısıyla öne çıkan Sarıgöl'de, Salihli merkez üssümüzden yaklaşık 25 dakikada sahaya ulaşıyoruz. 55 tonluk Hiab, mobil ve 25 metre sepetli vinç filomuzla her işi güvenle tamamlıyoruz.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Truck, t: "Bağ Tesisleri & Soğuk Hava Depoları", d: "Sarıgöl'deki üzüm işleme tesisleri, soğuk hava depoları, sandviç panel çatı ve çelik konstrüksiyon montajları." },
              { icon: CheckCircle, t: "Konteyner & Prefabrik Montajı", d: "Bağ evi, tarla konteyneri ve prefabrik yapıların nakliyesi, indirilmesi ve hassas yerleştirilmesi." },
              { icon: Shield, t: "25 Metre Sepetli Vinç Hizmeti", d: "Sarıgöl merkez ve köylerinde dış cephe boyama, tabela montajı, çatı onarımı ve yüksek aydınlatma bakımı." },
              { icon: Clock, t: "D585 Karayolu Acil Kurtarma", d: "Sarıgöl–Alaşehir–Denizli güzergahında devrilen kamyon, tır, traktör ve iş makinelerinin 7/24 kurtarılması." },
              { icon: Truck, t: "Trafo, Jeneratör & Sulama Pompası", d: "Tarımsal sulama sistemleri, derin kuyu pompaları, trafo ve ağır jeneratörlerin indirme-kaldırma işleri." },
              { icon: MapPin, t: "Operatör & Yakıt Dahil Şeffaf Fiyat", d: "G sınıfı sertifikalı operatörümüz ve yakıt dahil anahtar teslim kiralama; iş öncesi net fiyat garantisi." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{t}</h3>
                  <p className="text-gray-600 leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-orange-50 border-y border-orange-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Sarıgöl Operasyon Bilgileri</h2>
          <div className="flex justify-center gap-6 flex-wrap">
            <div className="bg-white border border-orange-200 rounded-xl p-6 min-w-40">
              <div className="text-2xl font-bold text-orange-600">~25 dk</div>
              <div className="text-gray-600 mt-1">Tahmini Ulaşım</div>
            </div>
            <div className="bg-white border border-orange-200 rounded-xl p-6 min-w-40">
              <div className="text-2xl font-bold text-orange-600">55 Ton</div>
              <div className="text-gray-600 mt-1">Maks. Hiab Kapasite</div>
            </div>
            <div className="bg-white border border-orange-200 rounded-xl p-6 min-w-40">
              <div className="text-2xl font-bold text-orange-600">25 Metre</div>
              <div className="text-gray-600 mt-1">Sepetli Platform</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Diğer Hizmet Bölgelerimiz</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { href: "/", t: "Salihli" },
              { href: "/salihli-osb-vinc-kiralama", t: "Salihli OSB" },
              { href: "/alasehir-vinc-kiralama", t: "Alaşehir" },
              { href: "/koprubasi-vinc-kiralama", t: "Köprübaşı" },
              { href: "/kula-vinc-kiralama", t: "Kula" },
              { href: "/ahmetli-vinc-kiralama", t: "Ahmetli" },
              { href: "/demirci-vinc-kiralama", t: "Demirci" },
              { href: "/hiab-vinc-kiralama-salihli", t: "55 Ton Hiab Vinç" },
            ].map(({ href, t }) => (
              <a key={t} href={href} className="block p-4 border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-all text-center font-medium text-gray-700 hover:text-orange-700">
                {t} →
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Sarıgöl'de Hemen Vinç Kiralayın</h2>
          <p className="text-orange-100 mb-8">7/24 kesintisiz hizmet · ~25 dakikada sahada · Sertifikalı operatör</p>
          <a href="tel:05444513341" onClick={trackCall}>
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 shadow-lg">
              <Phone className="h-5 w-5 mr-2" />0544 451 33 41
            </Button>
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Araz Vinç Salihli. Tüm hakları saklıdır. | <a href="/" className="hover:text-orange-400">Ana Sayfa</a> | <a href="/blog" className="hover:text-orange-400">Blog</a></p>
        </div>
      </footer>
    </div>
  );
}
