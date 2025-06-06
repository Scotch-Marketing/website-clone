import clsx from "clsx";
import React, { ChangeEvent } from "react";

// Todo - Keep this separate in resources OR combine with demo form

interface InputProps {
	id?: string;
	type?: string;
	placeholder?: string;
	required?: boolean;
	className?: string;
	handleOnChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({ id = "", type = "text", placeholder = "", required = false, className = "", handleOnChange }: InputProps) {
	return (
		<input
			id={id}
			name={id}
			type={type}
			placeholder={placeholder}
			onChange={handleOnChange}
			required={required}
			className={clsx(
				"block border-0 bg-none p-0 !leading-[1.3] text-black outline-0 ring-0 placeholder:text-black/60 focus:outline-0 focus:ring-0",
				className
			)}
		/>
	);
}
