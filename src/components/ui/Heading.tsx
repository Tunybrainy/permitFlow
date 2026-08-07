type HeadingProps = {
    title:string;
    description:string;
    children?: React.ReactNode;
}

export default function Heading({title, description, children}: HeadingProps) {
    return (
       <div className="mb-6 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-[2.75rem]">{title}</h1>
            <p className="text-base text-on-surface-variant sm:text-lg">{description}</p>
           
            </div>

             {children && <div className="flex gap-3">{children}</div>}
        </div>
    )
}
