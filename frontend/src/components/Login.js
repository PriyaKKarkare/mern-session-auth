import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const handleLogin = async () => {
		try {
			const res = await axios.post("http://localhost:5000/api/auth/login", { email, password }, { withCredentials: true });
			sessionStorage.setItem("user", JSON.stringify(res.data.user));
			navigate("/dashboard");
		} catch (err) {
			setError(err.response.data.message || "Login failed");
			setTimeout(() => setError(""), 3000);
		};
	}

	return (
		<div style={styles.container}>
			<div style={styles.card}>
				<h2 style={styles.heading}> Login</h2>
				{error && <div style={styles.error}>{error}</div>}
				<input
					onChange={(e) => setEmail(e.target.value)}
					type="email"
					style={styles.input}
					placeholder="Email" />
				<input
					onChange={(e) => setPassword(e.target.value)}
					type="password"
					style={styles.input}
					placeholder="Password" />
				<button style={styles.button} onClick={handleLogin}>Login</button>
			</div>
		</div >
	);
}


const styles = {
	container: {
		height: "100vh",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#f4f4f4"
	},
	card: {
		background: "#fff",
		padding: "30px",
		borderRadius: "10px",
		width: "320px",
		boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
	},
	heading: {
		textAlign: "center"
	},
	input: {
		width: "100%",
		padding: "10px",
		marginBottom: "15px",
		borderRadius: "5px",
		border: "1px solid #ccc"
	},
	button: {
		width: "100%",
		padding: "10px",
		backgroundColor: "#4CAF50",
		color: "white",
		border: "none",
		borderRadius: "5px",
		cursor: "pointer"
	},
	error: {
		backgroundColor: "#ff4d4d",
		color: "white",
		padding: "10px",
		borderRadius: "5px",
		marginBottom: "15px",
		textAlign: "center"
	}
};
export default Login
