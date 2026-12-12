import axios from 'axios';
import { useEffect, useState } from 'react';

const RecordedFeedbacks = () => {
    const [allFeedbacks, setAllFeedbacks] = useState([]);
    const BASE_URL = "http://localhost:5000";

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const response = await axios.get(`${BASE_URL}/feedbacks`);
                setAllFeedbacks(response.data.feedbacks || []);
            } catch (err) {
                console.log(err);
            }
        };

        fetchFeedbacks();
    }, []);

    return (
<section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                Recent Feedback
            </h2>
            <p className="mt-1 text-sm text-slate-500">
                What people are saying about the workspace.
            </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            {allFeedbacks.length} {allFeedbacks.length === 1 ? 'Feedback' : 'Feedbacks'}
        </span>
    </div>

    {allFeedbacks.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allFeedbacks.map((af, index) => (
                <article
                    key={af._id || index}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-slate-300"
                >
                    <p className="text-sm leading-relaxed text-slate-700">
                        {af.message}
                    </p>

                    <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700 uppercase">
                            {af.name?.charAt(0) || '?'}
                        </div>
                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-slate-900">
                                {af.name}
                            </h3>
                            <p className="truncate text-xs text-slate-500">
                                {af.email}
                            </p>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    ) : (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">No feedbacks yet</p>
            <p className="mt-1 text-xs text-slate-400">
                Submitted feedback will appear here.
            </p>
        </div>
    )}
</section>
    );
};

export default RecordedFeedbacks;
