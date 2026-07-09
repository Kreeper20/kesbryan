type books = {
    title: string;
    description: string;
    author: string;
    image: string | undefined;
}

export const Titles = (props: books) => {
    return (
        <div className="mt-5">
            <div className="items-center justify-center flex md:justify-start">
            <img src={props.image} alt={props.title} className="w-full aspect-3/4 object-cover rounded-2xl shadow-lg shadow-navy hover:-translate-y-1.25 transition-transform duration-300"
  />
            </div>
            <div className="text">
                <h5 className="mt-4 text-xl font-serif font-bold text-navy">{props.title}</h5>
                <p className=" text-sm font-sans text-navy/90">{props.description}</p>
                <p className=" text-sm indent-3 italic font-mono text-navy/90">{props.author}</p>
            </div>
        </div>
    )
}
