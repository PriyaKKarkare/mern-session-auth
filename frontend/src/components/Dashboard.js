import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {

	const navigate = useNavigate();
	const user = JSON.parse(sessionStorage.getItem("user"));

	const logout = () => {
		sessionStorage.removeItem("user");
		navigate("/");
	};

	return (
		<div>
			<h2>Dashboard</h2>
			<p>Welcome, {user.email}</p>
			<button onClick={logout}>Logout</button>
		</div>
	)
}


export default Dashboard;

