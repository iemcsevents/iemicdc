import Image from "next/image";

const PublicationDetails = () => {
  return (
    <section aria-labelledby="publication-heading" className="mb-8 rounded-3xl border border-purple-100 bg-purple-50 p-6 text-center sm:p-10">
      <h2 id="publication-heading" className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
        Publication &amp; Indexing Details
      </h2>
      <p className="text-lg text-gray-700">
        The IEM-ICDC 2027 proceedings will be published in Springer&apos;s{" "}
        <a href="https://link.springer.com/series/15179" className="font-semibold text-purple-800 underline underline-offset-4">
          Lecture Notes in Networks and Systems
        </a>{" "}
        series.
      </p>
      <Image
        src="/images/sp.png"
        width={2400}
        height={663}
        alt="Springer"
        className="mx-auto my-6 h-auto w-56 max-w-full"
      />
      <p className="text-gray-700">
        Springer lists the series in Scopus, INSPEC, WTI Frankfurt eG, zbMATH, and SCImago.
      </p>
    </section>
  );
};

export default PublicationDetails;
