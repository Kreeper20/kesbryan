
type Focus = {
    num: string;
    title: string;
    description: string;
}

export const Focusboxes = ({ num, title, description }: Focus) => {
    return (
        <div className="">
            <div className="h-full flex flex-col text-left relative overflow-hidden shadow-sm rounded-lg bg-white p-6 hover:shadow-lg before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-gold before:-translate-y-full before:transition-transform before:duration-300 before:ease-out hover:before:translate-y-0">
                <div className="h-full flex flex-col">
                    <h6 className="text-gold font-mono">.{num}</h6>
                    <h3 className="text-xl text-navy-2 font-semibold font-serif mb-1">{title}</h3>
                    <p className="text-navy-3 line-clamp-3">{description}</p>
                
                </div>
            </div>


        </div>
    )
} 