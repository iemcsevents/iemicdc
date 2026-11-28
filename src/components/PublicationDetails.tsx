import Image from "next/image";

const indexes = ["Scopus", "INSPEC", "WTI Frankfurt eG", "zbMATH", "SCImago"];

const PublicationDetails = () => {
  return (
    <section
      id="publication-details"
      aria-labelledby="publication-heading"
      className="mb-8 scroll-mt-28 overflow-hidden rounded-3xl border border-purple-200 bg-white shadow-sm"
    >
      <div className="grid md:grid-cols-[minmax(13rem,1fr)_minmax(0,2.2fr)]">
        <div className="flex flex-col items-center justify-center gap-5 border-b border-purple-100 bg-[#f1ebf9] px-5 py-7 md:border-b-0 md:border-r md:py-9">
          <div className="max-w-full rounded-lg border border-purple-200 bg-white px-3 py-2.5">
            <Image
              src="/images/sp.png"
              width={2400}
              height={663}
              alt="Springer"
              className="h-auto w-36 sm:w-40 lg:w-44"
            />
          </div>
          <Image
            src="/images/springer-lnns-cover.jpg"
            width={153}
            height={229}
            alt="Series cover for Lecture Notes in Networks and Systems"
            className="h-auto w-32 rounded-r-sm ring-1 ring-black/10 shadow-[6px_10px_20px_rgba(46,16,69,0.22)] md:w-[153px]"
          />
        </div>

        <div className="px-6 py-8 sm:px-10 md:self-center md:py-10 lg:px-14">
          <h2 id="publication-heading" className="flex items-center gap-3 text-sm font-bold tracking-wide text-purple-800">
            <span aria-hidden="true" className="h-0.5 w-5 shrink-0 bg-purple-500" />
            Publication &amp; Indexing Details
          </h2>
          <h3 className="mt-4 font-serif text-[clamp(1.75rem,4.2vw,3.5rem)] font-normal leading-[1.08] tracking-tight text-[#2e1743]">
            <span className="md:block">Lecture Notes in</span>{" "}
            <span className="md:block">Networks and Systems</span>
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
            The IEM-ICDC 2027 conference proceedings will be published in this Springer book series.
          </p>

          <div className="mt-6 border-t border-purple-100 pt-5">
            <a
              href="https://link.springer.com/series/15179"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-purple-800 underline decoration-purple-400 underline-offset-4 transition-colors hover:text-purple-950 hover:decoration-current focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600"
            >
              View the series on Springer
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-purple-200 bg-purple-50 px-6 py-4 sm:flex-row sm:items-baseline sm:gap-x-6 sm:px-10 lg:px-14">
        <p className="shrink-0 text-sm font-bold text-purple-950">Series indexed in</p>
        <ul role="list" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700 sm:gap-x-6">
          {indexes.map((index) => (
            <li key={index}>{index}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PublicationDetails;
