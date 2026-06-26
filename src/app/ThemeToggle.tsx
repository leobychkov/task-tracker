'use client'

import {useTheme} from "next-themes";
import {Moon, Sun} from "lucide-react";

export function ThemeToggle() {
	const {theme, setTheme} = useTheme();

	return (
		<div className="mt-3.5 fixed left-5 bottom-5 z-10">
			<button
				type="button"
				onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
				className="p-2 rounded-full bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-colors"
			>
				{theme === "dark" ? <Sun size={20}/> : <Moon size={20}/>}
			</button>
		</div>
	);
}