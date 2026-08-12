import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginsignup from './components/Loginsignup/loginSignup'
import Createpost1 from './components/Createpostuser/createpostuser'
import Createpost2 from './components/Createpostartist/Createpostartist'
import Feed from './components/Feed/Feed'

function App() {
  return (
   <Router>
      <Routes>
        <Route path="/" element={<Loginsignup/>}></Route>
        <Route path="/userpost" element={<Createpost1/>}></Route>
        <Route path="/artistpost" element={<Createpost2/>}></Route>
        <Route path="/feed" element={<Feed/>}></Route>
      </Routes>
    </Router>
  )
}

export default App
