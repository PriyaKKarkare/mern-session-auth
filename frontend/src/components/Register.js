import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [message, setMessage] = useState("");
	const navigate = useNavigate();

	const handleRegister = async (e) => {
		e.preventDefault();
		try {
			const res = await axios.post(
				"http://localhost:5000/api/auth/register",
				{ email, password }
			);

			setMessage("Registration Successful ✅");

			setTimeout(() => {
				navigate("/login");
			}, 1500);

		} catch (err) {
			setMessage(err.response?.data?.message || "Registration Failed");
		}
	};

	return (
		<form onSubmit={handleRegister}>
			<div style={styles.container}>
				<div style={styles.card}>
					<h2 style={styles.heading}>Register</h2>

					{message && <div style={styles.message}>{message}</div>}

					<input
						type="email"
						placeholder="Enter Email"
						style={styles.input}
						onChange={(e) => setEmail(e.target.value)}
					/>

					<input
						type="password"
						placeholder="Enter Password"
						style={styles.input}
						onChange={(e) => setPassword(e.target.value)}
					/>

					<button type="submit" style={styles.button}>
						Register
					</button>

					<p style={{ textAlign: "center", marginTop: "10px" }}>
						Already have an account? <Link to="/login">Login</Link>
					</p>
				</div>
			</div>
		</form>
	);
};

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
		backgroundColor: "#2196F3",
		color: "white",
		border: "none",
		borderRadius: "5px",
		cursor: "pointer"
	},
	message: {
		backgroundColor: "#4CAF50",
		color: "white",
		padding: "10px",
		borderRadius: "5px",
		marginBottom: "15px",
		textAlign: "center"
	}
};

export default Register;