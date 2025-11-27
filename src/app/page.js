import Image from "next/image";
import HomePage from "./homePage/page.jsx";
import DetectionPage from "./disease-detection/page.jsx";

export default function Home() {
  return (
    
<div className="bg-white" >
    <HomePage/>
    {/* <DetectionPage/> */}
    </div>
    
  );
}
