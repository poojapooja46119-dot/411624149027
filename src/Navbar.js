import{ Link} from "react-router-dom"
export default function Navbar(){
    return(
        <ul>
            <li>
                <Link to='/add'>Add</Link>
            </li>

            <li>Subtract</li>
            <li>Multiply</li>
            <li>Division</li>
        </ul>
    )
}