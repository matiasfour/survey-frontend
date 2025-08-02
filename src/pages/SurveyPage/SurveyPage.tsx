import React, { useEffect, useState } from "react";
import type { Question as QuesttionType } from "../../types";
import { fetchQuestions, submitResponses } from "../../api/api";
import Question from "../../components/Question/Question";
import styles from "./survey.module.scss";
import Button from "../../components/Button/Button";
import { useAuth } from "../../auth/useAuth";
import { useNavigate } from "react-router";

const SurveyPage = () => {
	const [questions, setQuestions] = useState<QuesttionType[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [answers, setAnswers] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const { token } = useAuth();
	const navigate = useNavigate();

	const currentQuestion = questions[currentQuestionIndex];
	const isLastQuestion = currentQuestionIndex === questions.length - 1;
	const isFirstQuestion = currentQuestionIndex === 0;
	const currentAnswer = answers[currentQuestion?.id] || "";

	const handleLoadSurvey = async () => {
		try {
			const questions = await fetchQuestions();
			setQuestions(questions);
		} catch {
			setError("Failed to load survey");
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		handleLoadSurvey();
	}, []);

	const handleChange = (value: string) => {
		console.log(currentQuestion);
		console.log(value);
		if (currentQuestion) {
			setAnswers(prevAnswers => ({
				...prevAnswers,
				[currentQuestion.id]: value,
			}));
		}
	};

	const canGoNext = () => currentAnswer.trim() !== "";

	const handleNext = () => {
		if (!canGoNext) {
			return;
		}

		if (!isLastQuestion) {
			setCurrentQuestionIndex(prevIndex => prevIndex + 1);
		}
	};

	const handleBack = () => {
		if (!isFirstQuestion) {
			setCurrentQuestionIndex(prevIndex => prevIndex - 1);
		}
	};

	const handleSubmit = async () => {
		if (!canGoNext || !token) {
			return;
		}

		try {
			const submissionPromises = Object.entries(answers).map(
				([questionId, answer]) => submitResponses({ questionId, answer }, token)
			);
			await Promise.all(submissionPromises);
			navigate("/review");
		} catch {
			setError("Failed to submit responses");
		}
	};

	if (error) {
		return <div className={styles.error}>{error}</div>;
	}

	if (isLoading) {
		return <div>Loading...</div>;
	}

	return (
		<div>
			<div className={styles.container}>
				<h1>Survey</h1>
				<Question
					currentQuestion={currentQuestion}
					currentAnswer={currentAnswer}
					handleChange={handleChange}
				/>
				<Button onClick={handleBack} text="Back" variant="outline" />

				{isLastQuestion ? (
					<Button onClick={handleSubmit} text="Submit Survey" variant="solid" />
				) : (
					<Button onClick={handleNext} text="Next" variant="solid" />
				)}
			</div>
		</div>
	);
};

export default SurveyPage;
