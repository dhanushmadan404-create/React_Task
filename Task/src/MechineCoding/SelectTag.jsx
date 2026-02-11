import { useState } from "react";
import "./Select.css";
function SelectTag() {
  const [status, setstatus] = useState(false);
  const [content, setcontent] = useState("please select your state");
  const [cities, setCities] = useState(["chennai", "mumbai", "delhi"]);
  return (
    <div className="Hero">
      <b>{content}</b>
      <button
        onClick={() => {
          setstatus(!status);
        }}
      >
        Select
      </button>
      {status && (
        <div>
          {cities.map((city, index) => {
            return (
              <b
                key={index}
                onClick={(e) => {
                  setcontent(e.target.textContent);
                  setstatus(false);
                }}
              >
                {city}
              </b>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SelectTag;
