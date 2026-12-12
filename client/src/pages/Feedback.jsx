import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';

const Feedback = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const BASE_URL = "http://localhost:5000";

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(`${BASE_URL}/addfeedback`, {
                name,
                email,
                message
            });
            console.log(response);
            setName("");
            setEmail("");
            setMessage("");

            toast.success(response.data.message);
        }
        catch (err) {
            console.log(err);
            toast.error(err);
        }

    }

    return (
        <>
      <div className="bg-white text-slate-900 antialiased">
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-xs">
            <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
                alt="Modern workspace interior"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-900/50 to-slate-900/60" />

            <div className="relative mx-auto max-w-xl px-6 py-12 text-center sm:px-8 sm:py-16">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Support &amp; Suggestions
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Feedback
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    Share your thoughts, report an issue, or let us know how we can improve.
                </p>
            </div>
        </section>
    </div>

    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xs">
                <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                    alt="Team collaborating on feedback"
                    className="h-80 w-full object-cover sm:h-112"
                />
            </div>

            <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                    Send us a message
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    We read every submission and get back when needed.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label
                            htmlFor="feedback-name"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Name
                        </label>
                        <input
                            id="feedback-name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="feedback-email"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Email
                        </label>
                        <input
                            id="feedback-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="feedback-message"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Message
                        </label>
                        <textarea
                            id="feedback-message"
                            rows={4}
                            placeholder="Write your feedback here..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="mt-1.5 block w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20 sm:w-auto sm:px-6"
                    >
                        Send Feedback
                    </button>
                </form>
            </div>
        </div>
    </section>
</div>
</>
    )
}

export default Feedback
