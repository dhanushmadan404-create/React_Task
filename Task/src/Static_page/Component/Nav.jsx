
import "../Style/Nav.css"
function Nav({logo,so1,so2}){
    return(
        <div className="Nav">
            <div>
                <img src={logo} alt="This is logo" />
                <h1>Logo</h1>
            </div>
            <div>
                <img src={so1} alt="facebook" />
                <img src={so2} alt="instagram" />
            </div>

        </div>
    )
}

export default Nav