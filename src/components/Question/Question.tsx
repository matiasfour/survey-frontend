import type { Question as QuestionType } from "../../types";
import Input from "../Input/Input";
import styles from "./question.module.scss";
interface QuestionProps {
	currentQuestion: QuestionType;
	currentAnswer: string | number;
	handleChange: (value: string) => void;
}

const Question = ({
	currentQuestion,
	currentAnswer,
	handleChange,
}: QuestionProps) => {
	return (
		<div className={styles.question}>
			<h2>{currentQuestion.title}</h2>
			<p>{currentQuestion.description}</p>
			<Input
				value={currentAnswer}
				onChange={e => handleChange(e.target.value)}
				placeholder="Type your answer here..."
				label={""}
			/>
		</div>
	);
};

export default Question;
