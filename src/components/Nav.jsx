import { useState, useEffect } from "react";
import LetterLab from "../assets/logo.png";
import "../components/Css/Nav.css";

function Nav() {
  const [themecolor, setThemecolor] = useState("#1a1a1a");
  const [textcolor, setTextcolor] = useState("#f0f8ff");

  const handlethemecolor = (e) => {
    const selectedthemeColor = e.target.value;
    setThemecolor(selectedthemeColor);
    document.documentElement.style.setProperty(
      "--bg-color",
      selectedthemeColor,
    );
    sessionStorage.setItem("--bg-color", selectedthemeColor);
  };

  const handletextcolor = (e) => {
    const selectedtextcolor = e.target.value;
    setTextcolor(selectedtextcolor);
    document.documentElement.style.setProperty(
      "--text-color",
      selectedtextcolor,
    );
    sessionStorage.setItem("--text-color", selectedtextcolor);
  };

  useEffect(() => {
    const savedthemecolor = sessionStorage.getItem("--bg-color");
    if (savedthemecolor) {
      setThemecolor(savedthemecolor);
      document.documentElement.style.setProperty("--bg-color", savedthemecolor);
    }

    const savedtextcolor = sessionStorage.getItem("--text-color");
    if (savedtextcolor) {
      setTextcolor(savedtextcolor);
      document.documentElement.style.setProperty(
        "--text-color",
        savedtextcolor,
      );
    }
  }, []);

  return (
    <nav className="navbar">
      <img className="logo" src={LetterLab} alt="Letter Lab"></img>
      <div className="right-container">
        <div className="theme-container">
          <span>Theme Color</span>
          <input
            type="color"
            className="colorPicker"
            value={themecolor}
            onChange={handlethemecolor}
          />
        </div>

        <div className="text-container">
          <span>Text Color</span>
          <input
            type="color"
            className="colorPicker"
            value={textcolor}
            onChange={handletextcolor}
          />
        </div>
      </div>
    </nav>
  );
}

export default Nav;
