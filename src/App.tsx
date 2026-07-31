import { Backdrop } from "./components/layout/Backdrop/Backdrop";
import { ScrollProgress } from "./components/layout/ScrollProgress/ScrollProgress";
import { Header } from "./components/layout/Header/Header";
import { Footer } from "./components/layout/Footer/Footer";
import { WhatsappFab } from "./components/layout/WhatsappFab/WhatsappFab";
import { Hero } from "./components/sections/Hero/Hero";
import { StackStrip } from "./components/sections/StackStrip/StackStrip";
import { Services } from "./components/sections/Services/Services";
import { Process } from "./components/sections/Process/Process";
import { Advantages } from "./components/sections/Advantages/Advantages";
import { Team } from "./components/sections/Team/Team";
import { Contact } from "./components/sections/Contact/Contact";
import { useTheme } from "./hooks/useTheme";

/**
 * Página única de Devs MRS.
 * El orden de las secciones sigue el recorrido del visitante:
 * qué hacemos → cómo lo hacemos → por qué nosotros → quiénes somos → contacto.
 */
export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#servicios">
        Saltar al contenido
      </a>

      <Backdrop />
      <ScrollProgress />
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <StackStrip />
        <Services />
        <Process />
        <Advantages />
        <Team />
        <Contact />
      </main>

      <Footer />
      <WhatsappFab />
    </>
  );
}
