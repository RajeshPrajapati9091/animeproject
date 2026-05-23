import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from "./comman/Header"
import Footer from "./comman/Footer"
import Home from "./pages/Home"
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Animes from "./pages/Animes";
import Manga from "./pages/Manga";
import AnimeDetails from "./pages/AnimeDetails";
import MangaDetails from "./pages/MangaDetails";

function App() {
  
  return (
    <>
     <BrowserRouter>
     <Header/>
     <Routes>
     
      <Route path="/" element= {<Home/>}/>
      <Route path="Animes" element= {<Animes/>}/>
      <Route path="Manga" element= {<Manga/>}/>
      <Route path="/AnimeDetails/:id" element={<AnimeDetails/>}/>
      <Route path="/MangaDetails/:id" element={<MangaDetails/>}/>
     </Routes>
     <Footer/>
     </BrowserRouter>
    </>
  )
}

export default App
