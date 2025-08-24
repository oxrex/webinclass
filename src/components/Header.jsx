import "./Header.css";
import { MdWbSunny } from "react-icons/md";
import { WiMoonAltWaxingCrescent4 } from "react-icons/wi";

const Header = ({ title, theme, setTheme }) => {
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <nav>
      <h1>{title}</h1>
      <span onClick={toggleTheme}>
            {theme==="light" ? <MdWbSunny size={30}/> : <WiMoonAltWaxingCrescent4 size={30}/>}
      </span>
      
    </nav>
  );
};

export default Header;
