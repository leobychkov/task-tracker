type Props = {
	text: string;
}

export default function Badge({text}: Props) {
	return (
		<span className="text-primary bg-purple-200 rounded-xl px-3 py-1 text-xs font-medium">{text}</span>
	);
}