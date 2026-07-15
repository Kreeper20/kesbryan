import { MapPin, PhoneCall, Mail, Clock} from "lucide-react";
export const ContactBoxes = () => {
    return (
        <>


            <div className="container grid mt-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 md:gap-8 gap-3 mx-auto mb-12 grid-cols-1 px-6 md:px-16 lg:px-24 xl:px-36 text-left ">
                <div className="p-6 bg-white rounded-2xl shadow-md w-full h-full flex flex-col wrap-break-word">

                    <MapPin size={30} className="text-gold mb-3" />
                    <h6 className="text-lg font-serif font-bold text-navy-3">Location</h6>
                    <p className="text-navy/80 whitespace-normal wrap-break-word">11B , Nekpenekpen street</p>
                </div>
                 <div className="p-6 bg-white rounded-2xl shadow-md w-full h-full flex flex-col wrap-break-word">
                    <Mail size={30} className="text-gold mb-3" />
                    <h6 className="text-lg font-serif font-bold text-navy-3">Email</h6>
                    <p className="text-navy/80 whitespace-normal wrap-break-word">kessbryan2007@gmail.com</p>
                </div>
                 <div className="p-6 bg-white rounded-2xl shadow-md w-full h-full flex flex-col wrap-break-word">
                    <PhoneCall size={30} className="text-gold mb-3" />
                    <h6 className="text-lg font-serif font-bold text-navy-3 ">Phone</h6>
                    <p className="text-navy/80 whitespace-normal wrap-break-word">+234 913 410 3120</p>
                </div>
                 <div className="p-6 bg-white rounded-2xl shadow-md w-full h-full flex flex-col wrap-break-word">
                    <Clock size={30} className="text-gold mb-3" />
                    <h6 className="text-lg font-serif font-bold text-navy-3">Office Hours</h6>
                    <p className="text-navy/80 whitespace-normal wrap-break-word">Monday - Friday: 9AM - 5PM</p>
                </div>
            </div>

        </>
    );
};