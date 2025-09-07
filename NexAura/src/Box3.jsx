import "./Box3.css";
import Img1 from "./Img.jsx";
import Img2 from "./Img2.jsx";
import Content1 from "./Content1.jsx";
import Content2 from "./Content2.jsx";
import Content3 from "./Content3.jsx";
import Img3 from "./Img3.jsx";  
function Box3(){
    return(
        <div className="box3">
          <div id="box3-content">
            <Img1 />
            <Content1 />
            <Content2 />
            <Img2 />  
            <Img3 />
            <Content3/>
          </div>
        </div>
    )
}
export default Box3;    