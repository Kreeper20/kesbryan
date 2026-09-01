
export const SupplyBoxes = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-cream p-6 w-full rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">For Authors</h3>
                <p className="text-gray-700">We shepherd your manuscript through every stage of publishing, from first draft to finished book.</p>
            </div>
            <div className="bg-navy-3 p-6 w-full rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2 text-white">For Schools</h3>
                <p className="text-gray-300">We supply curriculum-aligned, classroom-ready titles on reliable schedules and competitive trade terms.</p>
            </div> 
            <div className="bg-accent-2 p-6 w-full rounded-lg  shadow-md">
                <h3 className="text-xl font-semibold mb-2 text-white">For Readers</h3>
                <p className="text-white">We develop distinguished publications that meet the needs of diverse readerships and subject areas.</p>
            </div>
        </div>
    );
}