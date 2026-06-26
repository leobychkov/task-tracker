import HeadingL2 from "@/components/ui/HeadingL2/HeadingL2";
import {TASKS} from "@/components/layout/last-tasks/last-tasks.data";
import LastTaskCard from "@/components/layout/last-tasks/LastTaskCard";

export default function LastTasks() {
    return (
        <div>
            <HeadingL2 className="mb-3">
                Last Tasks <span className="opacity-50">(3)</span>
            </HeadingL2>

            {
                TASKS.length ? (
                    <div className="grid grid-cols-3 gap-6">
                        {
                            TASKS.map(task => (
                                <LastTaskCard key={task.id} task={task} />
                            ))
                        }
                    </div>
                ): (<div>No tasks available</div>)
            }
        </div>
    )
}