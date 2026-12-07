import { useEffect, useState } from "react";
import "../styles/khutbaat.css";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import KhutbaList from "../components/khutbaat/KhutbaList";
import KhutbaBanner from "../components/khutbaat/KhutbaBanner";
import KhutbaActions from "../components/khutbaat/KhutbaActions";
import KhutbaIntro from "../components/khutbaat/KhutbaIntro";
import KhutbaOutline from "../components/khutbaat/KhutbaOutline";
import KhutbaSummary from "../components/khutbaat/KhutbaSummary";
import { getKhutbaById, getKhutbaat, khutbaatUi } from "../data/khutbaatData";

// /khutbaat              -> list of approved duroos/khutbaat
// /khutbaat?khutbaId=1   -> reading view
function readKhutbaId() {
  const raw = new URLSearchParams(window.location.search).get("khutbaId");
  if (raw === null) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : NaN; // NaN = invalid, shows "not found"
}

function Loading() {
  return (
    <p role="status" className="mx-auto max-w-6xl px-4 py-20 text-center text-[#1B2A23]/70">
      {khutbaatUi.loading}
    </p>
  );
}

function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#0F3D2E]">{khutbaatUi.notFoundTitle}</h1>
      <p className="mt-3 text-[#1B2A23]/80">{khutbaatUi.notFoundBody}</p>
      <a
        href="/khutbaat"
        className="mt-6 inline-block rounded-full bg-[#0F3D2E] px-5 py-2 text-sm font-bold text-white hover:bg-[#17513E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
      >
        ← {khutbaatUi.backToList}
      </a>
    </section>
  );
}

function ListView() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let alive = true;
    getKhutbaat().then((rows) => {
      if (alive) setItems(rows);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!items) return <Loading />;
  return <KhutbaList items={items} />;
}

function ReadingView({ khutbaId }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let alive = true;
    getKhutbaById(khutbaId).then((detail) => {
      if (alive) setState(detail ? { status: "ready", detail } : { status: "missing" });
    });
    return () => {
      alive = false;
    };
  }, [khutbaId]);

  if (state.status === "loading") return <Loading />;
  if (state.status === "missing") return <NotFound />;

  const { khutba, subject, approver } = state.detail;
  return (
    <article>
      <KhutbaBanner khutba={khutba} subject={subject} />
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-8 sm:py-10">
        <KhutbaActions title={khutba.title} />
        <KhutbaIntro khutba={khutba} />
        <KhutbaOutline khutba={khutba} subject={subject} />
        <KhutbaSummary summary={khutba.khutbaSummary} approver={approver} />
      </div>
    </article>
  );
}

export default function KhutbaatPage() {
  const [khutbaId] = useState(readKhutbaId);

  let view;
  if (khutbaId === null) view = <ListView />;
  else if (Number.isNaN(khutbaId)) view = <NotFound />;
  else view = <ReadingView khutbaId={khutbaId} />;

  return (
    <div className="khutbaat-page flex min-h-screen flex-col bg-[#F5F5F5] text-[#1B2A23]">
      <Navbar />
      <main className="flex-1">{view}</main>
      <Footer />
    </div>
  );
}
