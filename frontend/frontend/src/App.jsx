import { useState } from "react";

function App() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    // Handle input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
                "http://localhost:3000/api/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            setMessage(data.message);

            // Clear form
            setFormData({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {

            console.log(error);
            setMessage("Something went wrong!");

        }
    };

    return (
        <div>

            <h1>Registration Form</h1>

            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <br />

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                />

                <br /><br />

                <label>Email:</label>
                <br />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                />

                <br /><br />

                <label>Password:</label>
                <br />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

            <h3>{message}</h3>

        </div>
    );
}

export default App;