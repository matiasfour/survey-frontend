import React from "react";
import styles from "./input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string;
}
const Input = (props: InputProps) => {
	return <input className={styles.input} {...props} />;
};

export default Input;
