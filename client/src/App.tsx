import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, Router as WouterRouter } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import MobileCallBar from "./components/MobileCallBar";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import FileManager from "./pages/FileManager";
import ServiceMobilCrane from "./pages/ServiceMobilCrane";
import ServiceSafeTransport from "./pages/ServiceSafeTransport";
import Service24_7 from "./pages/Service24_7";
import ServiceConstruction from "./pages/ServiceConstruction";
import ServiceIndustrial from "./pages/ServiceIndustrial";
import ServiceSepetliVinc from "./pages/ServiceSepetliVinc";
import ServiceAgirVasitaKurtarma from "./pages/ServiceAgirVasitaKurtarma";
import ServiceHiabVinc from "./pages/ServiceHiabVinc";
import Blog from "./pages/Blog";
import BlogSalihliVincKiralama from "./pages/BlogSalihliVincKiralama";
import BlogSepetliVincMiIskeleMi from "./pages/BlogSepetliVincMiIskeleMi";
import BlogSalihliVincKiralamaFiyatlari from "./pages/BlogSalihliVincKiralamaFiyatlari";
import BlogAgirVasitaKurtarmaRehberi from "./pages/BlogAgirVasitaKurtarmaRehberi";
import BlogHiabVincNedir from "./pages/BlogHiabVincNedir";
import BlogAgirYukTasimaGuvenlik from "./pages/BlogAgirYukTasimaGuvenlik";
import BlogVincOperasyonundaHavaKosullari from "./pages/BlogVincOperasyonundaHavaKosullari";
import BlogSanayiTesislerindeVincKiralama from "./pages/BlogSanayiTesislerindeVincKiralama";
import BlogMobilVincNedir from "./pages/BlogMobilVincNedir";
import BlogAcilVincHizmeti from "./pages/BlogAcilVincHizmeti";
import LocationAlasehir from "./pages/LocationAlasehir";
import LocationKula from "./pages/LocationKula";
import LocationDemirci from "./pages/LocationDemirci";
import LocationKoprubasiSarigol from "./pages/LocationKoprubasiSarigol";
import LocationSarigol from "./pages/LocationSarigol";
import LocationKoprubasi from "./pages/LocationKoprubasi";
import LocationSalihliOsb from "./pages/LocationSalihliOsb";
import LocationAhmetli from "./pages/LocationAhmetli";

function AppRouter() {
  const hook = (globalThis as { __WOUTER_HOOK__?: () => [string, (path: string) => void] }).__WOUTER_HOOK__;
  const routes = (
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/files" component={FileManager} />
        {/* Hizmet sayfaları */}
        <Route path="/mobil-vinc-kiralama-salihli" component={ServiceMobilCrane} />
        <Route path="/hiab-vinc-kiralama-salihli" component={ServiceHiabVinc} />
        <Route path="/sepetli-vinc-kiralama-salihli" component={ServiceSepetliVinc} />
        <Route path="/agir-vasita-kurtarma-salihli" component={ServiceAgirVasitaKurtarma} />
        <Route path="/insaat-vinc-kiralama-salihli" component={ServiceConstruction} />
        <Route path="/sanayi-vinc-kiralama-salihli" component={ServiceIndustrial} />
        <Route path="/guvenli-tasima-salihli" component={ServiceSafeTransport} />
        <Route path="/acil-vinc-hizmeti-salihli" component={Service24_7} />
        {/* Eski URL'ler */}
        <Route path="/service/mobile-crane" component={ServiceMobilCrane} />
        <Route path="/service/safe-transport" component={ServiceSafeTransport} />
        <Route path="/service/24-7" component={Service24_7} />
        <Route path="/service/construction" component={ServiceConstruction} />
        <Route path="/service/industrial" component={ServiceIndustrial} />
        {/* Blog */}
        <Route path="/blog" component={Blog} />
        <Route path="/blog/mobil-vinc-nedir" component={BlogMobilVincNedir} />
        <Route path="/blog/acil-vinc-hizmeti-7-24" component={BlogAcilVincHizmeti} />
        <Route path="/blog/sepetli-vinc-mi-iskele-mi" component={BlogSepetliVincMiIskeleMi} />
        <Route path="/blog/salihli-vinc-kiralama-fiyatlari" component={BlogSalihliVincKiralamaFiyatlari} />
        <Route path="/blog/agir-vasita-kamyon-kurtarma-rehberi" component={BlogAgirVasitaKurtarmaRehberi} />
        <Route path="/blog/salihli-vinc-kiralama" component={BlogSalihliVincKiralama} />
        <Route path="/blog/hiab-vinc-nedir" component={BlogHiabVincNedir} />
        <Route path="/blog/agir-yuk-tasima-guvenlik" component={BlogAgirYukTasimaGuvenlik} />
        <Route path="/blog/vinc-operasyonunda-hava-kosullari" component={BlogVincOperasyonundaHavaKosullari} />
        <Route path="/blog/sanayi-tesislerinde-vinc-kiralama" component={BlogSanayiTesislerindeVincKiralama} />
        {/* Konum sayfaları — tamamen ASCII URL */}
        <Route path="/alasehir-vinc-kiralama" component={LocationAlasehir} />
        <Route path="/kula-vinc-kiralama" component={LocationKula} />
        <Route path="/demirci-vinc-kiralama" component={LocationDemirci} />
        <Route path="/koprubasi-sarigol-vinc-kiralama" component={LocationKoprubasiSarigol} />
        <Route path="/sarigol-vinc-kiralama" component={LocationSarigol} />
        <Route path="/koprubasi-vinc-kiralama" component={LocationKoprubasi} />
        <Route path="/salihli-osb-vinc-kiralama" component={LocationSalihliOsb} />
        <Route path="/ahmetli-vinc-kiralama" component={LocationAhmetli} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
  );
  if (hook) {
    return <WouterRouter hook={hook}>{routes}</WouterRouter>;
  }
  return <WouterRouter>{routes}</WouterRouter>;
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <AppRouter />
          <MobileCallBar />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
