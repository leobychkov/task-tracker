type Props = {
	title: string;
}

export default function SidebarHeading({title}: Props) {
	return (
		<span className="block font-medium mb-1.5 text-neutral-400 dark:text-white opacity-70">
			{title}
		</span>
	);
}