import React from "react";
import cx from "classnames";
import styles from "./button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	text: string;
	variant: "solid" | "outline";
}

const Button = (props: ButtonProps) => {
	return (
		<button
			onClick={props.onClick}
			className={cx(styles.button, styles[props.variant], props.className)}
		>
			{props.text}
		</button>
	);
};

export default Button;
