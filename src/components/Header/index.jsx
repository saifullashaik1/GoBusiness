import "./index.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-container">

        {/* Left */}
        <div className="left">
          <div className="logo">GO BUSINESS</div>

          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">About Us</a>
            <a href="#">Courses</a>
            <a href="#">Projects</a>
            <a href="#">Contact</a>
          </div>
        </div>

        {/* Right */}
        <div className="right">
          <button className="try-btn">Try for free</button>

          <div className="user">
            <div className="avatar"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Header;