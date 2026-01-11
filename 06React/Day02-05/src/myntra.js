import React from "react";
import ReactDOM from "react-dom/client"
import Card from ".src/component/Card";
import Footer from ".src/component/Footer";
import Header from ".src/component/Header";
import arr from ".src/utils/dummy"
import {greet as goa, meet as roa} from ".src/utils/dummy"


function App(){
  return(<>
    <Header/>
    <div className="middle" style={{display:"flex", gap:"10px" , flexWrap:"wrap"}}>
        {
          arr.map((value,index)=> <Card key={index} cloth={value.cloth} offer={value.Offer}/>)   
        }
       
    </div>
    <Footer/>
    </>
  )
}




const Root = ReactDOM.createRoot(document.getElementById('root'));
Root.render(<App/>);
