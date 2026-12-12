import axios from 'axios';
import { useEffect, useState } from 'react';

const AdminListing = () => {
    const [allFeedbacks, setAllFeedbacks] = useState([]);
    const BASE_URL = "http://localhost:5000";

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const response = await axios.get(`${BASE_URL}/feedbacks`);
                console.log(response.data.feedbacks);
                setAllFeedbacks(response.data.feedbacks);
            } catch (err) {
                console.log(err);
            }
        };

        fetchFeedbacks();
    }, []);

    return (
       <div className="mx-auto my-12 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Administration
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Feedback List
            </h1>
        </div>
        <p className="text-sm text-slate-500">
            {allFeedbacks.length} {allFeedbacks.length === 1 ? 'entry' : 'entries'}
        </p>
    </div>

    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                        <th scope="col" className="w-16 px-4 py-3.5">
                            #
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                            Name
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                            Email
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                            Message
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-right">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 bg-white">
                    {allFeedbacks.length > 0 ? (
                        allFeedbacks.map((af, index) => (
                            <tr
                                key={af._id || index}
                                className="transition-colors hover:bg-slate-50/80"
                            >
                                <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-400">
                                    {index + 1}
                                </td>
                                <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-900">
                                    {af.name}
                                </td>
                                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                                    {af.email}
                                </td>
                                <td className="max-w-md px-4 py-4 leading-relaxed text-slate-600">
                                    {af.message}
                                </td>
                                <td className="whitespace-nowrap px-4 py-4 text-right">
                                    <div className="inline-flex items-center justify-end gap-2">
                                        <button
                                            type="button"
                                            className="cursor-pointer rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="cursor-pointer rounded-md border border-rose-200/80 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100/80 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={5}
                                className="px-6 py-14 text-center text-sm text-slate-500"
                            >
                                No feedbacks available yet.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
</div>
    );
};

export default AdminListing;
