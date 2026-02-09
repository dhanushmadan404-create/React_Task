import "../Style/Foot.css";

function Foot({ logo, so1, so2 }) {
  return (
    <footer className="Foot">
      <div className="foot-left">
        <img src={logo} alt="Company logo" />
        <h1>Logo</h1>
      </div>

      <div className="foot-right">
        <img src={so1} alt="facebook" />
        <img src={so2} alt="instagram" />
      </div>
    </footer>
  );
}

export default Foot;
