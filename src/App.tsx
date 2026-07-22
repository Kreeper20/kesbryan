import { Route, Routes } from "react-router-dom";
import { About } from './Components/pages/About'
import { Footer } from './Components/layout/Footer'
import { Header } from './Components/layout/Header'
import { Hero } from './Components/pages/Hero'
import { Books } from './Components/pages/Books'
import { Submission } from './Components/pages/Submission'
import { Services } from './Components/pages/Services'
import { Contact } from "./Components/pages/Contact";
import { HelmetProvider } from "react-helmet-async";

function App() {

  return (
    <>
      <HelmetProvider>
        <Header />
        <main className="flex-1">

          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/About" element={<About />} />
            <Route path="/Books" element={<Books />} />
            <Route path="/Services" element={<Services />} />
            <Route path="/Submission" element={<Submission />} />
            <Route path="/Contact" element={<Contact />} />
          </Routes>

        </main>
        <Footer />
      </HelmetProvider>



    </>
  )
}

export default App
