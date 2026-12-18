import { Routes , Route} from "react-router"
import MainLayout from "./Layout/MainLayout"
import Home from "./Home"

function App() {

  return (
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path="/" element={<Home/>}/>
      </Route>
    </Routes>
  )
}

export default App
