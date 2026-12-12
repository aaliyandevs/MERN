import { Link, Outlet } from 'react-router-dom'

const AppLayout = () => {
    return (
        <>
            <div className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
                <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
                    <nav
                        aria-label="Primary navigation"
                        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
                    >
                        <Link
                            to="/"
                            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-80"
                        >
                            <span className="inline-block h-2 w-2 rounded-full bg-slate-900" />
                            <span>Workspace</span>
                        </Link>

                        <div className="flex items-center gap-1 sm:gap-2">
                            <Link
                                to="/feedback"
                                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                            >
                                Feedback
                            </Link>

                            <details className="group relative">
                                <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 [&::-webkit-details-marker]:hidden">
                                    <span>Admin</span>
                                    <svg
                                        className="h-4 w-4 text-slate-400 transition-transform duration-150 group-open:rotate-180"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </summary>

                                <div className="absolute right-0 mt-1.5 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg ring-1 ring-black/5">
                                    <Link
                                        to="/admin-feedbacks"
                                        className="block rounded-md px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                    >
                                        Feedbacks
                                    </Link>
                                    <Link
                                        to="/admin-settings"
                                        className="block rounded-md px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                    >
                                        Settings
                                    </Link>
                                </div>
                            </details>
                        </div>
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
                    <Outlet />
                </main>

                <footer className="border-t border-slate-200 bg-slate-50/70">
                    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4">
                            <div className="col-span-2 sm:col-span-3 md:col-span-1">
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                                    <span className="inline-block h-2 w-2 rounded-full bg-slate-900" />
                                    <span>Workspace</span>
                                </div>
                                <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-500">
                                    Minimalist internal tools and feedback management.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                                    Services
                                </h2>
                                <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                                    <li>
                                        <Link to="/services/branding" className="transition-colors hover:text-slate-900">
                                            Branding
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/services/design" className="transition-colors hover:text-slate-900">
                                            Design
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/services/marketing" className="transition-colors hover:text-slate-900">
                                            Marketing
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/services/advertisement" className="transition-colors hover:text-slate-900">
                                            Advertisement
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                                    Company
                                </h2>
                                <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                                    <li>
                                        <Link to="/about" className="transition-colors hover:text-slate-900">
                                            About us
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/contact" className="transition-colors hover:text-slate-900">
                                            Contact
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/jobs" className="transition-colors hover:text-slate-900">
                                            Jobs
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/press" className="transition-colors hover:text-slate-900">
                                            Press kit
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                                    Legal
                                </h2>
                                <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                                    <li>
                                        <Link to="/terms" className="transition-colors hover:text-slate-900">
                                            Terms of use
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/privacy" className="transition-colors hover:text-slate-900">
                                            Privacy policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/cookies" className="transition-colors hover:text-slate-900">
                                            Cookie policy
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
                            <p className="w-full text-center">© {new Date().getFullYear()} Workspace. All rights reserved.</p>                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}

export default AppLayout