import { mccUi } from "../../data/mccData";
import { formatDate, initials } from "./format";

function Avatar({ user }) {
  if (user?.photoURL) {
    return <img src={user.photoURL} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" />;
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#0F3D2E] bg-[#E3EFE8] text-base font-bold text-[#0F3D2E]"
    >
      {user ? initials(user.userName) : "?"}
    </span>
  );
}

// REVIEWS_ON_MCC has no rating column in v5, so there are no stars.
export default function MccReviews({ reviews }) {
  return (
    <section aria-labelledby="mcc-reviews">
      <h2 id="mcc-reviews" className="mb-4 text-2xl font-bold text-[#0F3D2E]">
        {mccUi.reviewsTitle}
      </h2>
      {reviews.length === 0 ? (
        <p className="text-[#1B2A23]/70">{mccUi.reviewsEmpty}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {reviews.map((r) => (
            <li key={r.reviewedBy} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <Avatar user={r.reviewer} />
              <div className="min-w-0 border-l-2 border-[#0F3D2E]/15 pl-4">
                <p className="font-bold text-[#1B2A23]">{r.reviewer?.userName}</p>
                <p className="text-xs text-[#1B2A23]/60">
                  <time dateTime={r.addedAt}>{formatDate(r.addedAt)}</time>
                </p>
                <p className="mt-2 text-sm leading-6 text-[#1B2A23]/90">{r.reviewRemarks}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
