import React, { useState } from "react";
import { useUserActions } from "../hooks/user.actions";



function LoginForm(){

    const [form, setForm] = useState({
        email: "",
        password: "",
    });
    
    const [error, setError] = useState(null)
    const [emailError, setEmailError] = useState(null)
    const [passwordError, setPasswordError] = useState(null)

    const userActions = useUserActions();

    const handleNavigateSignup = () => {
        window.location.href = `/register/`
    };


    const handleSubmit = (event) => {
        setError(null)
        setEmailError(null)
        setPasswordError(null)

        event.preventDefault();
        const loginForm = event.currentTarget;

        const data = {
            email: form.email,
            password: form.password,
        };

        userActions.login(data).catch((err) => {
            if(err.message){
                try{
                        const errMessage = JSON.parse(err.request.response);
                        console.log("errMessage: ", errMessage)
        
                        if (errMessage["detail"]){
                            setError(errMessage["detail"])
                        }
        
                        if (errMessage["email"]){
                            setEmailError(errMessage["email"])
                        }
                        if (errMessage["password"]){
                            setPasswordError(errMessage["password"])
                        }
                    }
                    catch(err){}
                console.log("errMessage: ", err.message)
            }
        });

    };

    return(
            <div className="d-flex flex-column align-items-center">
                <div
                id="login-form-row"
                className="row d-flex flex-column justify-content-start align-items-center align-content-stretch flex-sm-column justify-content-sm-start align-items-sm-center flex-md-column justify-content-md-start align-items-md-center flex-lg-row justify-content-lg-center align-items-lg-start flex-xl-row justify-content-xl-center align-items-xl-start flex-xxl-row justify-content-xxl-center align-items-xxl-start"
                >
                <div
                    id="login-column-1"
                    className="col-5 d-flex flex-column justify-content-start align-items-stretch order-last order-sm-last order-md-last order-lg-first order-xl-first order-xxl-first"
                >
                    <button
                    id="login-w-google-btn"
                    className="btn text-center border rounded-0"
                    type="button"
                    style={{
                        color: "rgb(255,255,255)",
                        fontFamily: '"Hachi Maru Pop", serif'
                    }}
                    >
                    Log in with google
                    </button>
                    <small
                    className="text-center"
                    style={{ fontFamily: '"Hachi Maru Pop", serif', marginTop: 69 }}
                    >
                    You do not have an account yet
                    </small>
                    <button
                    className="btn btn-primary text-center border rounded-0"
                    type="button"
                    style={{ fontFamily: '"Hachi Maru Pop", serif', marginTop: 22 }}
                    onClick={handleNavigateSignup}
                    >
                    Sign up
                    </button>
                    <button
                    className="btn btn-primary text-center border rounded-0"
                    type="button"
                    style={{ fontFamily: '"Hachi Maru Pop", serif', marginTop: 23 }}
                    >
                    Sign up with google
                    </button>
                </div>
                <div
                    id="login-column-2"
                    className="col-2 d-none d-sm-none d-md-none d-lg-flex d-xl-flex d-xxl-flex flex-row justify-content-center justify-content-xxl-center align-items-xxl-center"
                    style={{ height: "100%" }}
                >
                    <div className="vr" style={{ height: 219 }} />
                </div>
                <div
                    id="login-column-3"
                    className="col-5 order-first order-sm-first order-md-first order-lg-last order-xl-last order-xxl-last"
                >
                    <form
                    onSubmit={handleSubmit}
                    >
                    <input
                        className="border rounded-0 form-control has-validation"
                        id="enter-email-input"
                        type="text"
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Enter your email address"
                        style={{
                        textAlign: "center",
                        fontSize: 15,
                        width: "100%"
                        }}
                        required
                    />
                    {emailError && <div style={{marginTop: 5, color: "red"}}> <small>{emailError}</small> </div>}
                    <input
                        className="border rounded-0 form-control"
                        type="password"
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="Password"
                        style={{
                        textAlign: "center",
                        marginTop: 18,
                        fontFamily: '"Hachi Maru Pop", serif'
                        }}
                        required
                    />
                    {passwordError && <div style={{marginTop: 5, color: "red"}}> <small>{passwordError}</small> </div>}
                    <button
                    className="btn btn-primary text-center border rounded-0"
                    type="submit"
                    style={{
                        marginTop: 60,
                        fontFamily: '"Hachi Maru Pop", serif',
                        width: "100%"
                        }}
                    >
                    Login
                    </button>
                    {error && <div className="text-center" style={{marginTop: 10, color: "red"}}> <small>{error}</small> </div>}
                    </form>
                </div>
                </div>
            </div>

    )
}



export default LoginForm;