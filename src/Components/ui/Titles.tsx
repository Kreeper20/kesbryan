import { netlifyImage } from "../../utils/netlifyImage"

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
                    src={image && netlifyImage(image, { w: 600, fm: 'webp', q: 75 })}
                    loading="lazy"
                    alt={title}
                    srcSet={image ? `${netlifyImage(image, { w: 300, fm: 'webp', q: 75 })} 300w, ${netlifyImage(image, { w: 600, fm: 'webp', q: 75 })} 600w, ${netlifyImage(image, { w: 900, fm: 'webp', q: 75 })} 900w` : undefined}
                    decoding="async"
                    sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 900px"
                    className="w-full aspect-3/4 object-cover rounded-2xl shadow-lg shadow-navy hover:-translate-y-1.25 transition-transform duration-300"
                />
            </div>
            <div className="text mt-4">
               
                <h5 className="mt-1 text-xl font-serif font-bold text-navy-3">
                    {title}
                </h5>
                <p className="mt-1 text-sm italic font-mono text-navy/60">
                    by {author}
                </p>
                <p className="mt-2 text-sm font-sans text-navy/80">
                    {description}
                </p>
            </div>
        </div>
    )
}