import "./Header.css"

function Header() {
 
  return (  
    <>
     <div className="header">
      <img src="images/logo.png" width={30} height={60} id="img1"/>
      <ul>
        <a href="#home"><li>Home</li></a>
        <a href="#about"><li>About Us</li></a>
        <a href="#services"><li>Services</li></a>
        <a href="#careers"><li>Careers</li></a>
        <a href="#faq"><li>FAQ</li></a>
      </ul>
      <div className="search">
        <input type="text" placeholder="Search" />
     </div>
      <img src="images/search.png" width={20} height={20} id="img2"/>
      <img src="images/logo2.png" width={75} height={145} id="img3"/>
     </div>
    </>
  )
}
export default Header