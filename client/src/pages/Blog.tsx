import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Phone, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";

const posts = [
  {
    slug: "mobil-vinc-nedir",
    title: "Mobil Vinç Nedir? Ne Zaman Kullanılır?",
    excerpt: "Mobil vinçlerin özellikleri, kullanım alanları ve Salihli bölgesinde ne zaman tercih edilmesi gerektiği hakkında rehber.",
    date: "31 Ekim 2026",
  },
  {
    slug: "acil-vinc-hizmeti-7-24",
    title: "Salihli’de Acil Vinç Hizmeti: 7/24 Ne Zaman Aranmalı?",
    excerpt: "Kaza, arıza veya acil montaj durumlarında Salihli ve Manisa’da 7/24 vinç hizmeti nasıl çalışır?",
    date: "31 Ekim 2026",
  },
  {
    slug: "sepetli-vinc-mi-iskele-mi",
    title: "Dış Cephe ve Yüksek İrtifada Sepetli Vinç mi, İskele mi? (Maliyet ve Güvenlik)",
    excerpt: "Bina dış cephe boyası, cam temizliği, tabela montajı ve çatı tamirinde sepetli vinç ile iskele maliyet, süre ve güvenlik karşılaştırması.",
    date: "21 Ağustos 2026",
  },
  {
    slug: "salihli-vinc-kiralama-fiyatlari",
    title: "2026 Salihli Vinç Kiralama Fiyatları: Saatlik ve Günlük Ücretler Nasıl Hesaplanır?",
    excerpt: "Salihli, Alaşehir, Kula ve Ahmetli bölgesinde vinç kiralarken sürpriz maliyetlerle karşılaşmamak için fiyatı belirleyen 5 temel faktör.",
    date: "21 Ağustos 2026",
  },
  {
    slug: "agir-vasita-kamyon-kurtarma-rehberi",
    title: "Karayolunda Devrilen Kamyon ve Tır Nasıl Kurtarılır? (Kaza & Kasko Rehberi)",
    excerpt: "D300 karayolu ve Manisa yollarında devrilen kamyon, tır, dorse kurtarma aşamaları, vinç seçimi ve kasko sigorta prosedürleri.",
    date: "21 Ağustos 2026",
  },
  {
    slug: "salihli-vinc-kiralama",
    title: "Salihli'de Vinç Kiralama: Bilmeniz Gereken Her Şey",
    excerpt: "Salihli ve çevresinde vinç kiralama sürecinde dikkat edilmesi gereken noktalar, fiyatlar ve doğru firma seçimi hakkında kapsamlı rehber.",
    date: "20 Mart 2025",
  },
  {
    slug: "hiab-vinc-nedir",
    title: "Hiab Vinç Nedir? Kullanım Alanları ve Avantajları",
    excerpt: "55 tonluk Hiab vincin özellikleri, hangi işlerde kullanıldığı ve neden diğer vinç türlerinden farklı olduğu hakkında detaylı bilgi.",
    date: "15 Mart 2025",
  },
  {
    slug: "agir-yuk-tasima-guvenlik",
    title: "Ağır Yük Taşımada Güvenlik: 10 Temel Kural",
    excerpt: "Vinç operasyonlarında iş güvenliğini sağlamak için uyulması gereken temel kurallar ve sertifikasyon gereksinimleri.",
    date: "10 Mart 2025",
  },
  {
    slug: "vinc-operasyonunda-hava-kosullari",
    title: "Vinç Operasyonunda Hava Koşullarının Önemi",
    excerpt: "Rüzgar, yağmur ve don gibi hava koşullarının vinç operasyonlarını nasıl etkilediği ve hangi durumlarda çalışma durdurulmalıdır.",
    date: "1 Nisan 2025",
  },
  {
    slug: "sanayi-tesislerinde-vinc-kiralama",
    title: "Sanayi Tesislerinde Vinç Kiralama Rehberi",
    excerpt: "Fabrika ve OSB'lerde vinç seçimi, güvenlik protokolleri ve maliyet optimizasyonu için kapsamlı rehber.",
    date: "25 Mart 2025",
  },
];

export default function Blog() {
  useSEO({
    title: "Blog | Vinç Kiralama Rehberi – Araz Vinç Salihli",
    description: "Salihli ve Manisa'da vinç kiralama, iş güvenliği, Hiab vinç ve sanayi taşımacılığı hakkında uzman yazıları. Araz Vinç resmi blogu.",
    canonical: "https://arazvincsalihli.com/blog",
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Geri Dön</span>
            </Link>
            <span className="text-xl font-bold text-gray-900">Araz Vinç Blog</span>
            <a href="tel:05444513341">
              <Button className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg">
                <Phone className="h-4 w-4 mr-2" />Hemen Ara
              </Button>
            </a>
          </nav>
        </div>
      </header>

      <section className="pt-28 pb-16 bg-gray-50 flex-1">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Vinç &amp; Kaldırma Rehberi</h1>
            <p className="text-xl text-gray-600">Salihli, Alaşehir, Kula ve Manisa genelinde sepetli vinç, mobil vinç, Hiab kiralama ve ağır vasıta kurtarma hakkında uzman saha rehberleri.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full group">
                <Card className="h-full border-0 shadow-lg group-hover:shadow-xl transition-shadow cursor-pointer">
                  <CardContent className="p-6 flex flex-col h-full">
                    <p className="text-sm text-orange-600 mb-2">{post.date}</p>
                    <h2 className="font-bold text-gray-900 mb-3 leading-snug group-hover:text-orange-600 transition-colors">{post.title}</h2>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-orange-600 text-sm font-medium">
                      Devamını Oku <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Vinç Kiralama İçin Hemen Arayın</h2>
          <a href="tel:05444513341">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 shadow-lg">
              <Phone className="h-5 w-5 mr-2" />0544 451 33 41
            </Button>
          </a>
        </div>
      </section>

      <footer className="bg-gray-950 text-white py-10 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          <p className="mb-4">© {new Date().getFullYear()} Araz Vinç Salihli. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400">
            <Link href="/" className="hover:text-orange-400 transition-colors">Ana Sayfa</Link>
            <Link href="/sepetli-vinc-kiralama-salihli" className="hover:text-orange-400 transition-colors">Sepetli Vinç</Link>
            <Link href="/mobil-vinc-kiralama-salihli" className="hover:text-orange-400 transition-colors">Mobil Vinç</Link>
            <Link href="/agir-vasita-kurtarma-salihli" className="hover:text-orange-400 transition-colors">Ağır Vasıta Kurtarma</Link>
            <Link href="/acil-vinc-hizmeti-salihli" className="hover:text-orange-400 transition-colors">7/24 Acil Vinç</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
