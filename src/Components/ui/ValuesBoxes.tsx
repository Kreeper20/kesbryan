
type Values = {
    num: string;
    title: string;
    description: string;
}

export const ValuesBoxes = ({ num, title, description }: Values) => {
    return (
        <div className="h-full">
            <div className="h-full flex flex-col text-left relative overflow-hidden shadow-sm rounded-lg bg-white p-6 hover:shadow-lg before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-accent before:-translate-y-full before:transition-transform before:duration-300 before:ease-out hover:before:translate-y-0">
                <h6 className="text-accent font-mono">{num}</h6>
                <h3 className="text-xl text-navy-2 font-semibold font-serif mb-1">{title}</h3>
                <p className="text-navy-3 line-clamp-3">{description}</p>
            </div>
        </div>
    )
} 