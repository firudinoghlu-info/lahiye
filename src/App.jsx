import { useState, useEffect } from "react";

const colors = {
  Mavi: "#BFDBFE",
  Yasil: "#BBF7D0",
  Sari: "#FEF08A",
  Çəhrayı: "#FBCFE8",
  Bənövşəyi: "#DDD6FE"
};


export default function App() {
  const [selectedColor, setSelectedColor] = useState("Mavi");

  useEffect(() => {
  document.body.style.backgroundColor = colors[selectedColor];
}, [selectedColor]);
  return(
    <div>
      {Object.entries(colors).map(([name, color]) => (
        < button  onClick={() => {
            setSelectedColor(name)
          }}
          style={{backgroundColor: color}}
        
      
         >
             {name}
          key={name}
         
        </button>
      ))}    
    </div>
       
  );
}
