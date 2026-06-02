import  './Header.css';
import { useState } from 'react';
import logo from '../assets/logo.png';
export function Header({setCity}){
    const [input, setInput] = useState("");

    const handleSearch = () => {
    setCity(input);
  };
    return (
        <div className= "header">
            <div className= "header-left">

                <img src={logo} alt="Weather App Logo" className="logo" />

            </div>
            <div className="search-container">

                <input 
                    type="text" 
                    placeholder="Enter City..."  
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                />
                
                <button className="icon" onClick={handleSearch} > 🔍 </button>

            </div>
        </div>
        
    )
}