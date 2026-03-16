import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout';
import Home from "./pages/Home";
import Services from "./pages/Services";
import Bolg from './pages/Bolg';
import About from './pages/About';
import Contact from './Pages/Contact';

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />} >
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/bolg" element={<Bolg />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    )
  )
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App;

