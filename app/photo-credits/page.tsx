import PageHeader from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import { photoLicence, stockPhotos } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "Photo Credits",
  description: "Sources and licences of the photos used on this website.",
  path: "/photo-credits",
});

const link = "font-medium text-brand-dark underline underline-offset-4";

export default function PhotoCreditsPage() {
  return (
    <>
      <PageHeader
        title="Photo credits"
        description="These stock photos illustrate our divisions and categories. They do not show our own work or items for sale. Our own photos are in the portfolio."
      />
      <section className="container-page py-10">
        <p className="max-w-2xl leading-7 text-slate-700">
          These photos are used under the{" "}
          <a
            href={photoLicence.url}
            target="_blank"
            rel="noreferrer"
            className={link}
          >
            {photoLicence.name}
          </a>{" "}
          licence. They have been resized, compressed and cropped to fit the
          page.
        </p>
        <ul className="mt-6 max-w-2xl divide-y divide-slate-200 border-y border-slate-200">
          {Object.values(stockPhotos).map(({ src, alt, credit }) => (
            <li key={src} className="py-4 text-slate-800">
              <p className="text-[15px] text-slate-600">{alt}</p>
              <p className="mt-1">
                <a
                  href={credit.source}
                  target="_blank"
                  rel="noreferrer"
                  className={link}
                >
                  {credit.title}
                </a>{" "}
                by {credit.author}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
