import { useState } from "react";
import { useNavigate } from "react-router-dom";

 
function Auth(){

    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);

    const[formData, setFormData] = useState({
        email: "",
        username:"",
        password:""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = isLogin ?  "http://localhost:4000/synapse/login" : "http://localhost:4000/synapse/signup";

        const payload = isLogin ? { username: formData.username, password: formData.password } : formData;

        try{
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (!response.ok) {
                alert(data.message);
                return;
              }

            console.log(data);

            //Redirect after successful login
            if (isLogin) {
                localStorage.setItem("token", data.token); //storing token locally
                navigate("/synapse/home");
            }
        }

        catch(error){
            console.error("ERROR:", error);
        }
    };

    return(
        <div>
            <h1>{isLogin ? "Login" : "Signup"}</h1>
            {isLogin ? (
                <div>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label>username:</label>
                            <input 
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                            />

                        </div>

                        <div>
                            <label>Password:</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          />

                        </div>

                        <button type="submit">Login</button>
                    </form>

                </div>
            ) : (
                <div>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label>Email:</label>
                            <input type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value })}
                             />
                        </div>
                        
                        <div>
                            <label>Username:</label>
                            <input
                              type="text"
                              value={formData.username}
                              onChange={(e) =>
                                setFormData({ ...formData, username: e.target.value })
                              }
                            />
                        </div>

                        <div>
                          <label>Password:</label>
                          <input
                            type="password"
                            value={formData.password}
                            onChange={(e) =>
                              setFormData({ ...formData, password: e.target.value })
                            }
                          />
                        </div>
                        <button type="submit">Signup</button>
                    </form>
                </div>
            )}

            <button onClick={() => setIsLogin(!isLogin)}>
                Switch to {isLogin ? "Signup" : "Login"}
            </button>
        </div>
    );
}

export default Auth;