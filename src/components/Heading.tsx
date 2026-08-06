type HeadingProps = {
    title:string;
    description:string;
    children:   React.ReactNode;
}

export default function Heading({title, description, children}: HeadingProps) {
    return (
       <div className="max-sm:flex-col flex justify-between items-end mb-10">
            <div>
                <h1 className="flex text-[2.75rem] font-extrabold tracking-tight text-on-surface leading-tight">{title}</h1>
            <p className="flex text-on-surface-variant text-lg mb-5 break-all">{description}</p>
           
            </div>

             <div className=" flex mx-auto gap-3">{children}</div>
        </div>
    )
}
