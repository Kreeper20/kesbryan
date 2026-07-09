
export const SupplyBoxes = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-cream p-6 w-full rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">For Authors</h3>
                <p className="text-gray-700">We guide a book through every stage of publishing with care and craft.</p>
            </div>
            <div className="bg-navy-3 p-6 w-full rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2 text-white">For Schools</h3>
                <p className="text-gray-300">We supply classrooms with dependable titles at trade terms.</p>
            </div>
            <div className="bg-gold p-6 w-full rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2 text-white">For Readers</h3>
                <p className="text-gray-300">We provide quality books for readers of all ages and interests.</p>
            </div>
        </div>
    );
}