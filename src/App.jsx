
// on utilise la methode map pour retourner un tab 

import Header from "./compenents/Header";
import Footer from "./compenents/Footer";
import LeftContainer from "./layouts/LeftContainer";
import Visualization from "./layouts/Visualization/Visualization";

function App() {
  return (
    //  flex : display:flex => active le modèle de boîte flexible
    <div className="min-h-screen flex flex-col">
      <Header/>
     
      <main className=" flex flex-wrap justify-center items-center flex-grow bg-gray-100 px-10 md:flex-nowrap"> 
      {/*  la partie gauche de l application  */}
       <LeftContainer/>
      {/*  la partie droite de notre application */}
      <Visualization/>
       
      
      </main>
      <Footer/> 

    </div>
  );
}

export default App;
