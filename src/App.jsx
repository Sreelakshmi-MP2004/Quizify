
import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Home from './Pages/Home'
import Quiz from './Pages/Quiz'
// import Login from './Pages/Login'
// import Signup from './Pages/Signup'
import Result from './Pages/Result'
import Pnf from './Pages/Pnf'
import './App.css'

function App() {


  return (
    <>
      <Header />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        {/* <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> */}
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<Pnf />} />

      </Routes>


    </>
  )
}

export default App
