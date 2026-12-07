import { useEffect, useState } from "react";
import "../styles/mcc.css";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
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
  return (
    <p role="status" className="mx-auto max-w-6xl px-4 py-20 text-center text-[#1B2A23]/70">
      {mccUi.loading}
    </p>
  );
}

function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#0F3D2E]">{mccUi.notFoundTitle}</h1>
      <p className="mt-3 text-[#1B2A23]/80">{mccUi.notFoundBody}</p>
      <a
        href="/mcc"
        className="mt-6 inline-block rounded-full bg-[#0F3D2E] px-5 py-2 text-sm font-bold text-white hover:bg-[#17513E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
      >
        ← {mccUi.backToList}
      </a>
    </section>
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
    <div className="mcc-page flex min-h-screen flex-col bg-[#F5F5F5] text-[#1B2A23]">
      <Navbar />
      <main className="flex-1">{view}</main>
      <Footer />
    </div>
  );
}
