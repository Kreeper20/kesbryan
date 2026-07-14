type ContactBoxesProps = {
    name: string;
    description: string | number;
};

export const ContactBoxes = ({ name, description }: ContactBoxesProps) => {
    return (
        <div className="p-6 bg-white rounded-2xl shadow-md w-full h-full flex flex-col wrap-break-word">
            <h6 className="text-lg font-serif font-bold text-navy-3 mb-3">{name}</h6>
            <p className="text-navy/80 whitespace-normal wrap-break-word">{description}</p>
        </div>
    );
};