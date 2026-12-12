
const Hero = () => {
  return (
    <>
 <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
  <section className="relative flex min-h-88 items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 text-white antialiased shadow-xs sm:min-h-96">
    <img
      src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1920&q=80"
      alt="Architectural skyline at dusk"
      className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
    />
    <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/50 to-slate-900/60" />

    <div className="relative mx-auto w-full max-w-xl px-6 py-12 text-center sm:px-8 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
        Welcome
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Hello there
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-200">
        A calm, focused workspace designed to help your team organize ideas, gather feedback, and move faster without clutter.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white/30 sm:w-auto"
        >
          Get Started
        </button>
      </div>
    </div>
  </section>
</div>
    </>
  )
}

export default Hero