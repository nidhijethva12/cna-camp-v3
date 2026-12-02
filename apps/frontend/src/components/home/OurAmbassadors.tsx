import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { olympiadApiLive } from "@/lib/olympiad";
import { getCms } from "@/lib/payload";

/** The section stays off until this many Ambassadors are approved, so it never looks empty. */
const SHOW_FROM = 5;
const SHOW_UP_TO = 24;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * Approved Olympiad Ambassadors on the home page: name and city only, newest first. Their contact
 * details, codes and counts stay in the admin.
 */
export async function OurAmbassadors() {
  if (!olympiadApiLive) return null;
  const payload = await getCms();
  const { docs, totalDocs } = await payload.find({
    collection: "olympiad-ambassadors",
    where: { status: { equals: "approved" } },
    sort: "-approvedAt",
    limit: SHOW_UP_TO,
    depth: 0,
    select: { name: true, city: true },
  });
  if (totalDocs < SHOW_FROM) return null;

  return (
    <section className="wrap mt-16 sm:mt-24" aria-labelledby="ambassadors-title">
      <SectionHeader
        id="ambassadors-title"
        eyebrow="Olympiad Ambassadors"
        title="Our Ambassadors"
        intro="People who are taking Adventure Olympiad 2.0 to their schools, friends and towns."
      />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {docs.map((a) => (
          <li key={a.id} className="flex items-center gap-3 rounded-card border border-line bg-light px-3.5 py-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-[14px] font-extrabold text-primary"
            >
              {initials(a.name)}
            </span>
            <span className="min-w-0">
              <b className="block truncate font-display text-[15px]">{a.name}</b>
              {a.city && <span className="block truncate text-[13px] text-muted">{a.city}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
        {totalDocs > docs.length && <span className="text-muted">and {totalDocs - docs.length} more</span>}
        <Link href="/olympiad/ambassador" className="inline-flex items-center gap-1.5 font-bold text-primary underline">
          Become an Ambassador <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
