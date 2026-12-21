import { Routes , Route} from "react-router"
import { Toaster } from "sonner";
import MainLayout from "./Layout/MainLayout"
import Home from "./Home"
import ListMovie from "./ListMovie"
import ListActress from "./ListActress"
import SignIn from "./SignIn"
import SignUp from "./SignUp";
import SignLayout from "./Layout/SignLayout";
import DetailFilm from "./DetailFilm";

function App() {

  return (
    <>
      <Toaster position="top-center" richColors/>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/dramaPage/:Type/:Title?" element={<ListMovie/>}/>
          <Route path="/actressPage" element={<ListActress/>}/>
          <Route path="/detailFilm/:judul" element={<DetailFilm/>}/>
        </Route>

        <Route element={<SignLayout/>}>
          <Route path="/SignIn" element={<SignIn title="Welcome Back" />}/>
          <Route path="/SignUp" element={<SignUp title="Sign Up"/>}/>
        </Route>


      </Routes>
    </>
  )
}

export default App
