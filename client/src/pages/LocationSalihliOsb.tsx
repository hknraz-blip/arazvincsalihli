import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Phone, MapPin, CheckCircle, Truck, Shield, Zap, Clock, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useSEO } from "@/hooks/useSEO";

declare function gtagSendEvent(url: string): false;
const trackCall = () => { if (typeof gtagSendEvent === "function") gtagSendEvent("tel:05444513341"); };

export default function LocationSalihliOsb() {
  const [, navigate] = useLocation();
  useSEO({
    title: "Salihli OSB Vinç Kiralama | Organize Sanayi Makine & Fabrika Vinci – Araz Vinç",
    description: "Salihli Organize Sanayi Bölgesi (1. ve 2. Etap) fabrikaları için 55 tonluk Hiab, mobil ve sepetli vinç kiralama. CNC, pres, trafo montajı ve 5-10 dk ulaşım. Tel: 0544 451 33 41",
    canonical: "https://arazvincsalihli.com/salihli-osb-vinc-kiralama",
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Salihli OSB Vinç Kiralama",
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
            areaServed: [
              { "@type": "Place", name: "Salihli Organize Sanayi Bölgesi" },
              { "@type": "City", name: "Salihli" },
            ],
            description: "Salihli Organize Sanayi Bölgesi fabrikaları için 55 tonluk Hiab vinç, makine indirme-montaj, trafo ve sepetli platform kiralama hizmetleri.",
            url: "https://arazvincsalihli.com/salihli-osb-vinc-kiralama",
          }),
        }}
      />

      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors">
              <ArrowLeft className="h-5 w-5" /><span className="font-medium">Ana Sayfa</span>
            </button>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
              <a href="/" className="hover:text-orange-600">Ana Sayfa</a>
              <span>/</span>
              <span className="text-orange-600">Salihli OSB Vinç Kiralama</span>
            </div>
            <a href="tel:05444513341" onClick={trackCall}>
              <Button className="bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg">
                <Phone className="h-4 w-4 mr-2" />Hemen Ara
              </Button>
            </a>
          </nav>
        </div>
      </header>

      <section className="pt-24 min-h-[60vh] flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl text-white">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-orange-400" />
              <span className="text-orange-300 font-medium">Salihli Organize Sanayi Bölgesi · 5–10 Dakikada Sahada</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Salihli OSB <span className="text-transparent bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text">Vinç</span> Kiralama
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Salihli OSB 1. ve 2. Etap fabrikalarına özel; ağır makine indirme, CNC & enjeksiyon pres montajı, beton köşk-trafo kurulumu ve fabrika içi yüksek bakım işleri için İSG uyumlu, kurumsal faturalı vinç hizmeti.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:05444513341" onClick={trackCall}>
                <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg">
                  <Phone className="h-5 w-5 mr-2" />0544 451 33 41
                </Button>
              </a>
              <a
                href="https://wa.me/905444513341?text=Merhaba%2C%20Salihli%20OSB%20fabrikam%C4%B1z%20i%C3%A7in%20vin%C3%A7%20kiralama%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg">
                  <MessageCircle className="h-5 w-5 mr-2" />WhatsApp Kurumsal Teklif
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Salihli OSB Fabrikalarına Özel Çözümler</h2>
          <p className="text-gray-600 mb-10 max-w-3xl leading-relaxed">
            Üretimin bir saat bile durmasının büyük maliyet yarattığını biliyoruz. Salihli merkez üssümüzden Organize Sanayi Bölgesi'ne 5–10 dakikada ulaşıyor; İSG kurallarına tam uyumlu, periyodik muayeneli araçlarımız ve sertifikalı operatörlerimizle sıfır riskle çalışıyoruz.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Truck, t: "Tırdan Makine İndirme & Yerleştirme", d: "Yeni gelen CNC tezgahları, enjeksiyon makineleri, presler ve paketleme hatlarının tırdan indirilip fabrika içi temeline oturtulması." },
              { icon: Zap, t: "Trafo, Beton Köşk & Jeneratör Kurulumu", d: "Fabrika enerji altyapısı için yüksek tonajlı trafo, beton köşk, chiller soğutma grubu ve sanayi jeneratörlerinin montajı." },
              { icon: Shield, t: "İSG & Kurumsal Evrak Tam Uyumu", d: "OSB fabrika girişleri için gerekli operatör G sınıfı belgesi, vinç periyodik kontrol raporu, SGK ve kurumsal faturalama eksiksiz sağlanır." },
              { icon: CheckCircle, t: "Fabrika Çatı, Aydınlatma & Cephe Bakımı", d: "25 metre sepetli platform vincimizle yüksek fabrika tavan aydınlatmaları, yangın hattı, tabela ve dış cephe sandviç panel tamiratı." },
              { icon: Clock, t: "Gece & Hafta Sonu Planlı Bakım Desteği", d: "Üretim vardiyalarını aksatmamak için gece saatlerinde veya Pazar günleri planlı makine değişimi ve taşıma operasyonları." },
              { icon: Truck, t: "55 Ton Hiab ile Dar Kapı Manevrası", d: "Katlanır bomlu Hiab vincimizle hangar ve kapalı fabrika kapılarından hassas yük giriş-çıkışları." },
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

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">OSB Operasyon Avantajlarımız</h2>
          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { v: "5–10 Dk", l: "OSB'ye Ulaşım Süresi" },
              { v: "55 Ton", l: "Hiab & Mobil Kapasite" },
              { v: "%100 İSG", l: "Belgeli & Muayeneli Filo" },
              { v: "Kurumsal", l: "Sözleşmeli / Faturalı" },
            ].map(({ v, l }) => (
              <Card key={l} className="border-0 shadow-md text-center">
                <CardContent className="p-6">
                  <div className="text-2xl font-extrabold text-orange-600 mb-1">{v}</div>
                  <div className="text-gray-600 text-sm font-medium">{l}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">İlgili Hizmetler</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { href: "/hiab-vinc-kiralama-salihli", t: "55 Ton Hiab Vinç" },
              { href: "/sanayi-vinc-kiralama-salihli", t: "Sanayi Taşımacılığı" },
              { href: "/sepetli-vinc-kiralama-salihli", t: "Sepetli Platform Vinç" },
              { href: "/blog/sanayi-tesislerinde-vinc-kiralama", t: "Fabrika Vinç Rehberi" },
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
          <h2 className="text-4xl font-bold text-white mb-4">Salihli OSB İçin Hemen Teklif Alın</h2>
          <p className="text-orange-100 mb-8">Ücretsiz yerinde keşif · 5–10 dakikada sahada · 7/24 kesintisiz destek</p>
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
