import { Routes, Route } from "react-router"
import Home from "./Home"
import Contact from "./Contact"
import About from "./About"
import Navbar from "./Navbar"
import Phone from "./Phone"
import Email from "./Email"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />}>
          <Route path="phone" element={<Phone />} />
          <Route path="email" element={<Email />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
