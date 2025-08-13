import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Service from './components/Service.jsx'    
import Product from './components/Product.jsx'
import { Routes, Route } from 'react-router-dom'
import ProdcutsDetails from './components/ProdcutsDetails.jsx'
import ServiceDetails from './components/ServiceDetails.jsx'
const MapRoutes = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element= {<About/>}/>
      <Route path="/service" element={<Service/>}>
      <Route path="service/details" element={<ServiceDetails/>}/>
      </Route>
      <Route path="/product" element={<Product/>}/>
      <Route path="/product/detail/:name" element= {<ProdcutsDetails/>}/>
    </Routes>
    </>
  )
}

export default MapRoutes