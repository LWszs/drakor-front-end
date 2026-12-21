import { Routes , Route} from "react-router"
import MainLayout from "./Layout/MainLayout"
import Home from "./Home"
import ListMovie from "./ListMovie"
import ListActress from "./ListActress"
import SignIn from "./SignIn"
import { Toaster } from "sonner";

function App() {

  return (
    <>
      <Toaster position="top-center" richColors/>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/dramaPage/:Type/:Title?" element={<ListMovie/>}/>
          <Route path="/actressPage" element={<ListActress/>}/>
        </Route>

        <Route path="/SignIn" element={<SignIn/>}/>

      </Routes>
    </>
  )
}

export default App
