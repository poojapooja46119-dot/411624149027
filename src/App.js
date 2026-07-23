import Counter from "./Counter";
import {Add, Subtract, Multiply, Division} from './Math'
import{Routes, Route} from 'react-router-dom'
import Navbar from "./Navbar";

export default function App() {
    return (
        <div>
            <Routes>
                <Navbar/>
                <Route path="/counter" element={<Counter />}/>
                <Route path="/add" element={<Add/>}/>
                <Route path="/Subtract" element={<Subtract/>}/>
                <Route path="/Multiply" element={<Multiply/>}/>
                <Route path="/Division" element={<Division/>}/>

            </Routes>
            
        </div>
    );
}