import React, { useEffect, useState } from "react";
import { useAuth } from "../../auth/useAuth";
import { fetchUserResponses } from "../../api/api";
import type { Response } from "../../types";
import styles from "./review.module.scss";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router";

const ReviewPage = () => {
	const [responses, setResponses] = useState<Response[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const { token } = useAuth();
	const navigate = useNavigate();

	useEffect(() => {
		const loadResponses = async () => {
			if (!token) {
				navigate("/");
				return;
			}

			try {
				const userResponses = await fetchUserResponses(token);
				console.log("userResponses", userResponses);
				setResponses(userResponses);
			} catch {
				setError("Failed to load your responses");
			} finally {
				setLoading(false);
			}
		};

		loadResponses();
	}, [token, navigate]);

	if (loading) {
		return <div className={styles.loading}>Loading your responses...</div>;
	}

	if (error) {
		return <div className={styles.error}>{error}</div>;
	}

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<h1>Your Survey Responses</h1>
				<p>Review all the answers you've submitted</p>
			</div>

			{responses.length === 0 ? (
				<div className={styles.noResponses}>
					<p>You haven't submitted any responses yet.</p>
					<Button
						text="Start Survey"
						variant="solid"
						onClick={() => navigate("/survey")}
					/>
				</div>
			) : (
				<div className={styles.responsesList}>
					{responses.map((response, index) => (
						<div key={response.id || index} className={styles.responseCard}>
							<div className={styles.questionTitle}>
								{response.question?.title || "Question Title"}
							</div>
							{response.question?.description && (
								<div className={styles.questionDescription}>
									{response.question.description}
								</div>
							)}
							<div className={styles.answer}>
								<strong>Your Answer:</strong> {response.answer}
							</div>
							<div className={styles.timestamp}>
								Submitted:{" "}
								{response.createdAt
									? new Date(response.createdAt).toLocaleDateString()
									: "Date not available"}
							</div>
						</div>
					))}
				</div>
			)}

			<div className={styles.actions}>
				<Button
					text="Back to Survey"
					variant="outline"
					onClick={() => navigate("/survey")}
				/>
			</div>
		</div>
	);
};

export default ReviewPage;
