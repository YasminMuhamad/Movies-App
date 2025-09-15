import { useContext, useState } from "react"
import { LanguageContext } from "../Context/langContext";
import en from "../Local/en";
import ar from "../Local/ar";

export function Signup(props) {
    const { lang } = useContext(LanguageContext)
    const content = lang === "EN" ? en : ar;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[*@%$#])[A-Za-z\d*@%$#]{8,}$/;
    const usernameRegex = /^\S+$/;

    const [info, setInfo] = useState({
        name: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({
        nameErr: "",
        emailErr: "",
        usrErr: "",
        passErr: "",
        ConPassErr: ""
    });

    const handleForm = (e) => {
        const { name, value } = e.target;

        if (name === "name") {
            setInfo({ ...info, name: value });
            setErrors({
                ...errors,
                nameErr:
                    value.length === 0
                        ? "Name is required"
                        : value.length < 3
                            ? "Name must be at least 3 characters"
                            : ""
            });
        }
        else if (name === "email") {
            setInfo({ ...info, email: value });
            setErrors({
                ...errors,
                emailErr:
                    value.length === 0
                        ? "Email is required"
                        : !emailRegex.test(value)
                            ? "Email is invalid"
                            : ""
            });
        }
        else if (name === "username") {
            setInfo({ ...info, username: value });
            setErrors({
                ...errors,
                usrErr:
                    value.length === 0
                        ? "Username is required"
                        : !usernameRegex.test(value)
                            ? "Username must not contain spaces"
                            : ""
            });
        }
        else if (name === "password") {
            setInfo({ ...info, password: value });
            setErrors({
                ...errors,
                passErr:
                    value.length === 0
                        ? "Password is required"
                        : !passwordRegex.test(value)
                            ? `Password must be at least 8 characters, contain at least one 
                               lowercase, one uppercase, one digit and one special character (*@%$#)`
                            : ""
            });
        }
        else if (name === "confirmPassword") {
            setInfo({ ...info, confirmPassword: value });
            setErrors({
                ...errors,
                ConPassErr:
                    value.length === 0
                        ? "Confirm Password is required"
                        : value !== info.password
                            ? "Passwords should match"
                            : ""
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted ✅", info);
    };

    return (
        <div className="container border w-50 mt-4 p-3 rounded flex-grow-1 my-4">
            <h4 className="text-center m-3">{content.signup}</h4>
            <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-3">
                    <label className="form-label">{content.name}</label>
                    <input
                        type="text"
                        className={`form-control ${errors.nameErr && "border-danger"}`}
                        value={info.name}
                        onChange={handleForm}
                        name="name"
                        required
                    />
                    <p className="text-danger">{errors.nameErr}</p>
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label">{content.email}</label>
                    <input
                        type="text"
                        className={`form-control ${errors.emailErr && "border-danger"}`}
                        value={info.email}
                        onChange={handleForm}
                        name="email"
                        required
                    />
                    <p className="text-danger">{errors.emailErr}</p>
                </div>

                {/* Username */}
                <div className="mb-3">
                    <label className="form-label">{content.username}</label>
                    <input
                        type="text"
                        className={`form-control ${errors.usrErr && "border-danger"}`}
                        value={info.username}
                        onChange={handleForm}
                        name="username"
                        required
                    />
                    <p className="text-danger">{errors.usrErr}</p>
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="form-label">{content.password}</label>
                    <input
                        type="password"
                        className={`form-control ${errors.passErr && "border-danger"}`}
                        value={info.password}
                        onChange={handleForm}
                        name="password"
                        required
                    />
                    <p className="text-danger">{errors.passErr}</p>
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                    <label className="form-label">{content.confirm_password}</label>
                    <input
                        type="password"
                        className={`form-control ${errors.ConPassErr && "border-danger"}`}
                        value={info.confirmPassword}
                        onChange={handleForm}
                        name="confirmPassword"
                        required
                    />
                    <p className="text-danger">{errors.ConPassErr}</p>
                </div>

                {/* Button */}
                <div>
                    <button
                        type="submit"
                        className="btn btn-success mb-3 w-100"
                        disabled={
                            errors.nameErr ||
                            errors.emailErr ||
                            errors.usrErr ||
                            errors.passErr ||
                            errors.ConPassErr
                        }
                    >
                        {content.signup}
                    </button>
                </div>
            </form>
        </div>
    );
}
