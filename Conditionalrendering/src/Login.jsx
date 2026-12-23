// import React, { useState } from "react";

// const Login = () => {
//     let [login,setLogin ] = useState(false);
//     return (
//         <div>
//             <button onClick={() => setLogin(!login)}>
//                 {login ? "Logout" : "Login"}</button>

//             {/* {login && <h1>Welcome User</h1>}
//             {login === false && <h1>Please Login</h1>} */}
            
//             <h1>{login ? "Welcome User" : "Please Login"}</h1>
//         </div>
//     );
// };
 
// export default Login;
       

import React, { useState } from "react";
import { ImHappy } from "react-icons/im";
import { FaFaceSadTear } from "react-icons/fa6";


const Login = () => {
    let [login, setLogin] = useState(false);
    if (login) {
        return (
            <>
            <button onClick={() => setLogin(false)}>Logout</button>
            <h1>Welcome User <ImHappy /></h1>
            </>
        );
    }
    return (
        <>
            <button onClick={() => setLogin(true)}>Login</button>
            <h1>Please Login <FaFaceSadTear />  </h1>
        </>
    );
};

export default Login;