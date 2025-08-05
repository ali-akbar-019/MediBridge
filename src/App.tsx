import { Route, Routes } from "react-router-dom"
import Layout from "./components/Layout/Layout"
import Home from "./pages/Home"
import Services from "./pages/Services"
import About from "./pages/About"
import Testimonials from "./pages/Testimonials"
import Pricing from "./pages/Pricing"
import Contact from "./pages/Contact"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout>
        <Home />
      </Layout>} />
      <Route path="/services" element={<Layout>
        <Services />
      </Layout>} />
      <Route path="/about" element={<Layout>
        <About />
      </Layout>} />
      <Route path="/testimonials" element={<Layout>
        <Testimonials />
      </Layout>} />
      <Route path="/pricing" element={<Layout>
        <Pricing />
      </Layout>} />
      <Route path="/contact" element={<Layout>
        <Contact />
      </Layout>} />
    </Routes>
  )
}

export default App