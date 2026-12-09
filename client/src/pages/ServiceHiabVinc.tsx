import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Phone, CheckCircle, Truck, Shield, Wrench, Clock, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useSEO } from "@/hooks/useSEO";

declare function gtagSendEvent(url: string): false;
const trackCall = () => { if (typeof gtagSendEvent === "function") gtagSendEvent("tel:05444513341"); };

export default function ServiceHiabVinc() {
  const [, navigate] = useLocation();
  useSEO({
    title: "Salihli Hiab Vinç Kiralama | 55 Ton Kamyon Üstü Katlanır Bomlu Vinç – Araz Vinç",
    description: "Salihli, Salihli OSB, Alaşehir, Kula, Sarıgöl ve Ahmetli'de 55 tonluk Hiab vinç kiralama. Kamyon üstü katlanır bomla konteyner, trafo, makine indirme ve nakliye. Tel: 0544 451 33 41",
    canonical: "https://arazvincsalihli.com/hiab-vinc-kiralama-salihli",
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Salihli 55 Ton Hiab Vinç Kiralama",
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
            areaServed: ["Salihli", "Salihli OSB", "Ahmetli", "Alaşehir", "Sarıgöl", "Kula", "Köprübaşı", "Demirci"],
            description: "Salihli ve çevre ilçelerde 55 ton kapasiteli kamyon üstü katlanır bomlu Hiab vinç kiralama, yükleme, nakliye ve hassas montaj hizmetleri.",
            url: "https://arazvincsalihli.com/hiab-vinc-kiralama-salihli",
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
              <span className="text-orange-600">Hiab Vinç Kiralama</span>
            </div>
            <a href="tel:05444513341" onClick={trackCall}>
              <Button className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg">
                <Phone className="h-4 w-4 mr-2" />Hemen Ara
              </Button>
            </a>
          </nav>
        </div>
      </header>

      <section className="pt-24 min-h-[60vh] flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl text-white">
            <div className="inline-block mb-4 px-4 py-1.5 bg-orange-600/20 border border-orange-500/50 rounded-full">
              <span className="text-orange-300 text-sm font-semibold">55 Ton Kapasite · 30+ Metre Bom · Kendi Kasasıyla Nakliye</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Salihli <span className="text-transparent bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text">Hiab Vinç</span> Kiralama
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              55 tonluk katlanır bomlu Hiab vincimizle Salihli ve çevre ilçelerde hem ağır yükü kaldırıyor hem de aynı araçla güvenle taşıyoruz. Dar alanlarda üstün manevra kabiliyeti, 7/24 kesintisiz operasyon.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:05444513341" onClick={trackCall}>
                <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg">
                  <Phone className="h-5 w-5 mr-2" />0544 451 33 41
                </Button>
              </a>
              <a
                href="https://wa.me/905444513341?text=Merhaba%2C%2055%20tonluk%20Hiab%20vin%C3%A7%20kiralama%20hakk%C4%B1nda%20bilgi%20ve%20fiyat%20almak%20istiyorum."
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
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hiab Vinç Neden Tercih Edilir?</h2>
          <p className="text-gray-600 mb-10 max-w-3xl leading-relaxed">
            Kamyon üstü katlanır hidrolik bomlu (Hiab) vinçler, klasik mobil vinçlerin giremediği dar fabrika kapılarında, şehir içi sokaklarda ve şantiye alanlarında milimetrik hassasiyetle çalışır. Ayrıca yükü kendi kasasında taşıyabildiği için ayrı kamyon ve vinç kiralama maliyetini yarıya indirir.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Truck, t: "Tek Araçla Yükleme + Nakliye + İndirme", d: "Konteyner, trafo, jeneratör ve makine gibi yükleri kendi kasamıza alıp hedef noktada indirerek ekstra nakliye masrafını ortadan kaldırıyoruz." },
              { icon: Wrench, t: "Beton Köşk & Trafo Montajı", d: "Enerji nakil hatları, güneş enerjisi santralleri (GES) ve OSB fabrikaları için beton köşk ve trafo yerleştirme." },
              { icon: CheckCircle, t: "Fabrika & Sanayi Makine İndirme", d: "CNC tezgahları, enjeksiyon presleri, kompresör ve ağır sanayi ekipmanlarının fabrika içine hassas taşınması." },
              { icon: Shield, t: "Ağır Vasıta & İş Makinesi Kurtarma", d: "55 tonluk yüksek hidrolik güç ve polyester sapanlarla devrilen kamyon, tır ve iş makinelerinin hasarsız kurtarılması." },
              { icon: Clock, t: "Hızlı Kurulum & Zaman Tasarrufu", d: "Hidrolik ayakları sayesinde dakikalar içinde kurulum yapar, saatlik kiralama maliyetinizi minimumda tutar." },
              { icon: Shield, t: "Sertifikalı Operatör & Tam Güvenlik", d: "Periyodik muayeneli ekipman, G sınıfı sertifikalı operatör ve kurumsal firmalar için resmi faturalı çalışma." },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Teknik Özellikler</h2>
          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { v: "55 Ton", l: "Kaldırma Kapasitesi" },
              { v: "30+ Metre", l: "Katlanır Bom Erişimi" },
              { v: "7/24", l: "Kesintisiz Hizmet" },
              { v: "Salihli + 7 İlçe", l: "Hızlı İntikal Ağı" },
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">İlgili Hizmetler & Rehberler</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { href: "/salihli-osb-vinc-kiralama", t: "Salihli OSB Vinç" },
              { href: "/mobil-vinc-kiralama-salihli", t: "Mobil Vinç Kiralama" },
              { href: "/agir-vasita-kurtarma-salihli", t: "Ağır Vasıta Kurtarma" },
              { href: "/blog/hiab-vinc-nedir", t: "Hiab Vinç Nedir? (Rehber)" },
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
          <h2 className="text-4xl font-bold text-white mb-4">55 Tonluk Hiab Vinç İçin Hemen Arayın</h2>
          <p className="text-orange-100 mb-8">Salihli, OSB ve çevre ilçelerde 1 dakikada net fiyat teklifi</p>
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
