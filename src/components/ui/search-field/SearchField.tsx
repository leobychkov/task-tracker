import {Search} from "lucide-react";

type Props = {
	placeholder?: string;
	onChange: (value: string) => void;
	value: string;
}

export default function SearchField({placeholder = "Search something...", ...props}: Props) {
	return (
		<div className="flex items-center w-full max-w-sm px-4 py-2 bg-white dark:bg-white/10 rounded-full shadow-sm">
			<Search size={20} className="text-neutral-500 mr-2"/>
			<input
				type="search"
				placeholder={placeholder}
				value={props.value}
				onChange={e => {props.onChange(e.target.value)}}
				className="w-full bg-transparent focus:outline-none text-sm placeholder:text-neutral-400 text-neutral-800 dark:text-white"
			/>
		</div>
	);
}