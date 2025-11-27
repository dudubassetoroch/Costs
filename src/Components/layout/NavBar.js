import {Link} from 'react-router-dom'
import styles from './NavBar.module.css'
import Container from './Container'
import logo from '../../Img/costs_logo.png'

function NavBar(){
    return(
        <nav class = {styles.navbar}>
            <Container>
                <Link to ="/">
                    <img src={logo} alt='logo'></img>
                </Link>

                <ul class = {styles.list}>
                    <li class = {styles.item}> 
                        <Link to = "/">Home</Link>
                    </li>
                    <li class = {styles.item}> 
                        <Link to = "/projects">Projetos</Link>
                    </li>
                    <li class = {styles.item}> 
                        <Link to = "/contact">Empresa</Link>
                    </li>
                    <li class = {styles.item}> 
                        <Link to = "/company">Contato</Link>
                    </li>
                </ul>
            </Container>
      </nav>
    
    )
}

export default NavBar