
import logo from '../images/react.svg';

const Navbar = () => {
  return (
    <>
    <nav className='navbar'>
      <img className='logo' src={logo} alt="" />
      <ul className='nav-links'>
        <li><a href="/">Home</a></li>
        <li><a href="#jobs">jobs</a></li>
        <li><a href="/add job">add job</a></li>
      </ul>
    </nav>
    </>
  )
}

export default Navbar;