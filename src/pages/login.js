import { useContext, useState } from "react"
import { LanguageContext } from "../Context/langContext";
import en from "../Local/en";
import ar from "../Local/ar";

export function Login(props) {
    const { lang } = useContext(LanguageContext)
    const content = lang === "EN" ? en : ar;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const [info, setInfo] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({
        emailErr: "",
        passErr: ""
    });

    const handleForm = (e) => {
        const { name, value } = e.target;

        if (name === "email") {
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
        } else {
            setInfo({ ...info, password: value });
            setErrors({
                ...errors,
                passErr:
                    value.length === 0
                        ? "Password is required"
                        : value.length < 8
                            ? "Password must be at least 8 characters"
                            : ""
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted ✅", info);
    };

    return (
        <div className="container border w-25 mt-4 p-3 rounded">
            <h4 className="text-center m-3">{content.login}</h4>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="inputEmail4" className="form-label fw-bold">
                        {content.email}
                    </label>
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
                <div className="mb-3">
                    <label htmlFor="inputPassword4" className="form-label fw-bold">
                        {content.password}
                    </label>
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
                <div>
                    <button
                        type="submit"
                        className="btn btn-primary w-100 mb-3"
                        disabled={errors.emailErr !== "" || errors.passErr !== ""}
                    >
                        {content.login}
                    </button>
                </div>
            </form>
        </div>
    );
}
