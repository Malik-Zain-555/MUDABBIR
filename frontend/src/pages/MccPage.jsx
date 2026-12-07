import { useEffect, useState } from "react";
import PageShell from "../components/ui/PageShell";
import { LoadingState, NotFoundState } from "../components/ui/StatusMessage";
import MccCatalog from "../components/mcc/MccCatalog";
import MccBanner from "../components/mcc/MccBanner";
import MccInfoCards from "../components/mcc/MccInfoCards";
import MccOfferings from "../components/mcc/MccOfferings";
import MccRegisterCta from "../components/mcc/MccRegisterCta";
import MccReviews from "../components/mcc/MccReviews";
import { getMccById, getMccs, mccUi } from "../data/mccData";

// /mcc          -> course catalogue
// /mcc?mccId=1  -> one course
function readMccId() {
  const raw = new URLSearchParams(window.location.search).get("mccId");
  if (raw === null) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : NaN; // NaN = invalid, shows "not found"
}

function Loading() {
  return <LoadingState label={mccUi.loading} />;
}

function NotFound() {
  return (
    <NotFoundState
      title={mccUi.notFoundTitle}
      body={mccUi.notFoundBody}
      backHref="/mcc"
      backLabel={mccUi.backToList}
    />
  );
}

function CatalogView() {
  const [courses, setCourses] = useState(null);

  useEffect(() => {
    let alive = true;
    getMccs().then((rows) => {
      if (alive) setCourses(rows);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!courses) return <Loading />;
  return <MccCatalog courses={courses} />;
}

function DetailView({ mccId }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let alive = true;
    getMccById(mccId).then((detail) => {
      if (alive) setState(detail ? { status: "ready", detail } : { status: "missing" });
    });
    return () => {
      alive = false;
    };
  }, [mccId]);

  if (state.status === "loading") return <Loading />;
  if (state.status === "missing") return <NotFound />;

  const { mcc, scholar, units, offerings, reviews } = state.detail;
  return (
    <>
      <MccBanner mcc={mcc} scholar={scholar} />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:py-12">
        <MccInfoCards mcc={mcc} scholar={scholar} units={units} />
        <MccOfferings offerings={offerings} />
        <MccRegisterCta offerings={offerings} />
        <MccReviews reviews={reviews} />
      </div>
    </>
  );
}

export default function MccPage() {
  const [mccId] = useState(readMccId);

  let view;
  if (mccId === null) view = <CatalogView />;
  else if (Number.isNaN(mccId)) view = <NotFound />;
  else view = <DetailView mccId={mccId} />;

  return (
    <PageShell>{view}</PageShell>
  );
}
