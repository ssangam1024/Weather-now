import {Header} from './components/Header';
import { useState } from 'react';
import { WeatherReport } from './components/Report';
import './App.css'

function App(){
  const [city, setCity] = useState("");
    return (
        <div>
          <Header setCity={setCity} />
          <WeatherReport city={city}/>  
                
        </div>
    );

}
export default App