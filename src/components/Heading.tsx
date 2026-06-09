type HeadingProps = {
    title:string;
    description:string;
    children:   React.ReactNode;
}

export default function Heading({title, description, children}: HeadingProps) {
    return (
        <div className="flex justify-between items-end mb-10">
            <div>
                <h1 className="text-[2.75rem] font-extrabold tracking-tight text-on-surface leading-tight">{title}</h1>
            <p className="text-on-surface-variant text-lg">{description}</p>
           
            </div>

             <div className="flex gap-3">{children}</div>
        </div>
    )
}
