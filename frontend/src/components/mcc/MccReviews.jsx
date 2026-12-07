import { MessageSquareQuote } from "lucide-react";
import { mccUi } from "../../data/mccData";
import { formatDate, initials } from "./format";
import RevealOnScroll from "../ui/RevealOnScroll";

function Avatar({ user }) {
  if (user?.photoURL) {
    return <img src={user.photoURL} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-gold-accent/40" />;
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-base font-bold text-gold-accent ring-4 ring-sage-tint"
    >
      {user ? initials(user.userName) : "?"}
    </span>
  );
}

// REVIEWS_ON_MCC has no rating column in v5, so there are no stars.
export default function MccReviews({ reviews }) {
  return (
    <section aria-labelledby="mcc-reviews">
      <h2 id="mcc-reviews" className="mb-5 flex items-center gap-3 text-2xl font-extrabold text-emerald-deep">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint">
          <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
        </span>
        {mccUi.reviewsTitle}
      </h2>
      {reviews.length === 0 ? (
        <p className="text-ink/70">{mccUi.reviewsEmpty}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {reviews.map((r, i) => (
            <RevealOnScroll
              as="li"
              key={r.reviewedBy}
              index={i}
              className="flex gap-4 rounded-3xl border border-emerald-deep/10 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Avatar user={r.reviewer} />
              <div className="min-w-0 border-l-2 border-gold-accent/40 pl-4">
                <p className="font-bold text-ink">{r.reviewer?.userName}</p>
                <p className="text-xs text-ink/60">
                  <time dateTime={r.addedAt}>{formatDate(r.addedAt)}</time>
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/85">{r.reviewRemarks}</p>
              </div>
            </RevealOnScroll>
          ))}
        </ul>
      )}
    </section>
  );
}
