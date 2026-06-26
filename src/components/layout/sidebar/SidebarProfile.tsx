import {PROFILE} from "@/components/layout/sidebar/data/profile.data";
import {ChevronDown} from "lucide-react";

export default function SidebarProfile() {
	return (
		<div className="mb-8 flex gap-2.5 rounded-full bg-gray-200 p-1.5 pr-3 overflow-hidden">
			<div className="rounded-full w-[45] h-[45] bg-primary shrink-0"/>

			<div className="flex flex-col">
				<span className="font-medium text-[#2a2a2a]">{PROFILE.name}</span>
				<span className="opacity-60 text-xs font-medium text-[#2a2a2a]">{PROFILE.email}</span>
			</div>

			<button className="ml-auto">
				<ChevronDown size={16} className="opacity-70 text-[#121212]" />
			</button>
		</div>
	);
}