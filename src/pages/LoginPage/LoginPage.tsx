import React, { useEffect, useState } from "react";
import styles from "./login.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { login } from "../../api/api";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/useAuth";

const LoginPage = () => {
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

	const handleLogin = async (event: React.FormEvent) => {
		event.preventDefault();
		setLoading(true);
		setError(null);
		
		try {
			const data = await login(email, password);
			if (data.token) {
				setAuth(data.token);
				navigate("/survey");
			} else {
				throw new Error("No token received");
			}
		} catch (error) {
			console.error("Login failed:", error);
			setError("Login failed. Please check your credentials.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.loginCard}>
				<div className={styles.header}>
					<h1>Welcome Back</h1>
					<p>Sign in to your account to continue</p>
				</div>
				
				{error && <div className={styles.error}>{error}</div>}
				
				<form onSubmit={handleLogin} className={styles.form}>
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
						text={loading ? "Signing in..." : "Sign In"}
						variant="solid"
						type="submit"
						disabled={loading}
						className={styles.submitButton}
					/>
				</form>
				
				<div className={styles.footer}>
					<p>Don't have an account? <a href="/register">Sign up</a></p>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
