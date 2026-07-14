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
            <img 
            src={props.image}
             loading="lazy"
              alt={props.title} 
              srcSet={`${props.image}?w=300 300w, ${props.image}?w=600 600w, ${props.image}?w=900 900w`}
              decoding="async"
              fetchPriority="high"
              sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 900px"
              className="w-full aspect-3/4 object-cover rounded-2xl shadow-lg shadow-navy hover:-translate-y-1.25 transition-transform duration-300"
  />
            </div>
            <div className="text">
                <h5 className="mt-4 text-xl font-serif font-bold text-navy-3">{props.title}</h5>
                <p className=" text-sm font-sans text-navy">{props.description}</p>
                <p className=" text-sm indent-3 italic font-mono text-navy">{props.author}</p>
            </div>
        </div>
    )
}
