import { Routes , Route} from "react-router"
import MainLayout from "./Layout/MainLayout"
import Home from "./Home"
import ListMovie from "./ListMovie"

function App() {

  return (
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/dramaPage/:Type/:Title?" element={<ListMovie/>}/>
      </Route>
    </Routes>
  )
}

export default App
