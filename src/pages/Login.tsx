import { Link } from "react-router";
import { useUserContext } from "../hooks/useUserContext";

export const Login = () => {

    const {verifyUser} = useUserContext();
    return(
        <>
            <div>
                <p>
                    Login: <input type="text" id="login"/><br />
                    Password: <input type="text" id="password"/><br />
                </p>
                <Link to="recipes/" className= "buttonstyle"onClick={()=>{
                    const login = document.getElementById("login") as HTMLInputElement;
                    const pwd = document.getElementById("password") as HTMLInputElement;        
                    verifyUser(login.value, pwd.value);}}>Login</Link>
            </div>
        </>
    )
}