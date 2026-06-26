import type {DetailedHTMLProps, HTMLAttributes, PropsWithChildren} from "react";
import clsx from "clsx";

export default function HeadingL2({children, className, ...props}: PropsWithChildren<DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>>) {
    return (
        <h2
            className={clsx(
                "font-medium text-xl",
                className
            )}
            {...props}
        >
            {children}
        </h2>
    )
}