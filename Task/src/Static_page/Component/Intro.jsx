import man from "../../assets/Static/user.png";
import Form from "./Form";
import "../Style/Intro.css"
function Intro() {
  return (
    <div className="IntroContainer">
      <div >
        <img className="Image" src={man} alt="This is user" />
      </div>

      <div>
        <h1>Introduce your project</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit...</p>
        <Form />
      </div>
    </div>
  );
}

export default Intro;
