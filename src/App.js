import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Home from './Components/pages/Home'
import Company from './Components/pages/company'
import Contact from './Components/pages/contact'
import NewProject from './Components/pages/newproject'
import Container from './Components/layout/Container'
import NavBar from './Components/layout/NavBar'
import Footer from './Components/layout/Footer'
import Projests from './Components/pages/Projects'

function App() {
  return (
    <Router>
     <NavBar/>
        <Container customClass = "min-height">
          <Routes>    
              <Route path="/" element={<Home/>}/>
              <Route path="/projects" element={<Projests/>}/>
              <Route path="/company" element={<Company/>}/>
              <Route path="/contact" element={<Contact/>}/>
              <Route path="/newproject" element={<NewProject/>}/> 
          </Routes>
        </Container>
      <Footer/>
    </Router>
    
  );
}

export default App;
