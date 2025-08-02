import React, { useEffect, useState } from "react";
import { register } from "../../api/api";
import styles from "./register.module.scss";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/useAuth";

const RegisterPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const { token, setAuth } = useAuth();

	useEffect(() => {
		if (token) {
			navigate("/survey");
		}
	}, [navigate, token]);

	const handleRegister = async (event: React.FormEvent) => {
		event.preventDefault();
		setLoading(true);
		setError(null);

		try {
			const data = await register(email, password);
			if (data.token) {
				setAuth(data.token);
				navigate("/survey");
			} else {
				throw new Error("No token received");
			}
		} catch (error) {
			console.error("Registration failed:", error);
			setError("Registration failed. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.registerCard}>
				<div className={styles.header}>
					<h1>Create Account</h1>
					<p>Sign up to get started with our survey</p>
				</div>
				
				{error && <div className={styles.error}>{error}</div>}
				
				<form onSubmit={handleRegister} className={styles.form}>
					<div className={styles.formGroup}>
						<label className={styles.label} htmlFor="email">
							Email
						</label>
						<Input
							id="email"
							type="email"
							placeholder="Enter your email"
							onChange={e => setEmail(e.target.value)}
							required
							label="email"
							className={styles.input}
						/>
					</div>

					<div className={styles.formGroup}>
						<label className={styles.label} htmlFor="password">
							Password
						</label>
						<Input
							id="password"
							type="password"
							placeholder="Enter your password"
							onChange={e => setPassword(e.target.value)}
							required
							label="password"
							className={styles.input}
						/>
					</div>
					
					<Button
						text={loading ? "Creating account..." : "Create Account"}
						variant="solid"
						type="submit"
						disabled={loading}
						className={styles.submitButton}
					/>
				</form>
				
				<div className={styles.footer}>
					<p>Already have an account? <a href="/">Sign in</a></p>
				</div>
			</div>
		</div>
	);
};

export default RegisterPage;
