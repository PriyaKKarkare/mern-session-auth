const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res) => {
	const { email, password } = req.body;

	const hashed = await bcrypt.hash(password, 10);
	const user = await User.create({ email, password: hashed });

	res.json({ message: "User registered successfully" });
};

exports.loginUser = async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email });
		if (!user) return res.status(400).json({ success: false, message: "User not found" });

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) return res.status(400).json({ success: false, message: "Invalid credentials" });

		const token = jwt.sign({
			id: user._id
		},
			process.env.JWT_SECRET,
			{ expiresIn: "1h" }
		);

		res.cookie("token", token, {
			httpOnly: true,
			secure: false,
			sameSite: "lax",
			maxAge: 60 * 60 * 1000
		});

		res.json({
			success: true,
			message: "Login successful",
			user: {
				id: user._id,
				email: user.email
			}
		});
	} catch (error) {
		res.status(500).json({ success: false, message: "Server error" });
	}
}

exports.logoutUser = (req, res) => {
	res.clearCookie("token");
	res.json({ success: true, message: "Logged out successfully" });
}



