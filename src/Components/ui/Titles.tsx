type Book = {
    title: string;
    description: string;
    author: string;
    image: string | undefined;
}

export const Titles = ({ title, description, author, image }: Book) => {
    return (
        <div className="mt-5">
            <div className="items-center justify-center flex md:justify-start">
                <img
                    src={image}
                    loading="lazy"
                    alt={title}
                    srcSet={`${image}?w=300 300w, ${image}?w=600 600w, ${image}?w=900 900w`}
                    decoding="async"
                    fetchPriority="high"
                    sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 900px"
                    className="w-full aspect-3/4 object-cover rounded-2xl shadow-lg shadow-navy hover:-translate-y-1.25 transition-transform duration-300"
                />
            </div>
            <div className="text mt-4">
               
                <h2 className="mt-1 text-xl font-serif font-bold text-navy-3">
                    {title}
                </h2>
                <h3 className="mt-1 text-sm italic font-mono text-navy/60">
                    by {author}
                </h3>
                <h4 className="mt-2 text-sm font-sans text-navy/80">
                    {description}
                </h4>
            </div>
        </div>
    )
}