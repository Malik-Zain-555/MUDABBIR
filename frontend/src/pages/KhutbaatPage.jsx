import { useEffect, useState } from "react";
import "../styles/khutbaat.css";
import PageShell from "../components/ui/PageShell";
import { LoadingState, NotFoundState } from "../components/ui/StatusMessage";
import KhutbaList from "../components/khutbaat/KhutbaList";
import KhutbaBanner from "../components/khutbaat/KhutbaBanner";
import KhutbaActions from "../components/khutbaat/KhutbaActions";
import KhutbaIntro from "../components/khutbaat/KhutbaIntro";
import KhutbaOutline from "../components/khutbaat/KhutbaOutline";
import KhutbaSummary from "../components/khutbaat/KhutbaSummary";
import { getKhutbaById, getKhutbaat, khutbaatUi } from "../data/khutbaatData";

// /khutbaat              -> list of approved duroos/khutbaat
// /khutbaat?khutbaId=1   -> reading view (&print=1 also opens the print dialog)
function readKhutbaId() {
  const raw = new URLSearchParams(window.location.search).get("khutbaId");
  if (raw === null) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : NaN; // NaN = invalid, shows "not found"
}

function Loading() {
  return <LoadingState label={khutbaatUi.loading} />;
}

function NotFound() {
  return (
    <NotFoundState
      title={khutbaatUi.notFoundTitle}
      body={khutbaatUi.notFoundBody}
      backHref="/khutbaat"
      backLabel={khutbaatUi.backToList}
    />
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
  const [autoPrint] = useState(() => new URLSearchParams(window.location.search).get("print") === "1");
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
        <KhutbaActions title={khutba.title} autoPrint={autoPrint} />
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
    <PageShell className="khutbaat-page">{view}</PageShell>
  );
}
