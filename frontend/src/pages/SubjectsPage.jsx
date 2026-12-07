import { useEffect, useState } from "react";
import "../styles/subjects.css";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import SubjectList from "../components/subjects/SubjectList";
import SubjectBanner from "../components/subjects/SubjectBanner";
import SubjectDescription from "../components/subjects/SubjectDescription";
import RelatedAyaat from "../components/subjects/RelatedAyaat";
import SubjectSummary from "../components/subjects/SubjectSummary";
import SubjectQuiz from "../components/subjects/SubjectQuiz";
import {
  getSubjectById,
  getSubjectQuestions,
  getSubjects,
  getSubjectsCategories,
  subjectsUi,
} from "../data/subjectsData";

// /subjects             -> list of subjects
// /subjects?subjectId=1 -> one subject
function readSubjectId() {
  const raw = new URLSearchParams(window.location.search).get("subjectId");
  if (raw === null) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : NaN; // NaN = invalid, shows "not found"
}

function Loading() {
  return (
    <p role="status" className="mx-auto max-w-6xl px-4 py-20 text-center text-[#1B2A23]/70">
      {subjectsUi.loading}
    </p>
  );
}

function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#0F3D2E]">{subjectsUi.notFoundTitle}</h1>
      <p className="mt-3 text-[#1B2A23]/80">{subjectsUi.notFoundBody}</p>
      <a
        href="/subjects"
        className="mt-6 inline-block rounded-full bg-[#0F3D2E] px-5 py-2 text-sm font-bold text-white hover:bg-[#17513E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
      >
        ← {subjectsUi.backToList}
      </a>
    </section>
  );
}

function ListView() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([getSubjects(), getSubjectsCategories()]).then(([subjects, categories]) => {
      if (alive) setData({ subjects, categories });
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!data) return <Loading />;
  return <SubjectList subjects={data.subjects} categories={data.categories} />;
}

function DetailView({ subjectId }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let alive = true;
    Promise.all([getSubjectById(subjectId), getSubjectQuestions(subjectId)]).then(([detail, questions]) => {
      if (!alive) return;
      setState(detail ? { status: "ready", detail, questions } : { status: "missing" });
    });
    return () => {
      alive = false;
    };
  }, [subjectId]);

  if (state.status === "loading") return <Loading />;
  if (state.status === "missing") return <NotFound />;

  const { subject, category, scholar, ayaat, summary } = state.detail;
  const shortName = subject.subjectNameEng.replace(/\s*\(.*\)$/, "");

  return (
    <>
      <SubjectBanner subject={subject} category={category} scholar={scholar} />
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 sm:py-12">
        <SubjectDescription description={subject.description} />
        <RelatedAyaat ayaat={ayaat} />
        <SubjectSummary summary={summary} />
        <SubjectQuiz subjectName={shortName} questions={state.questions} />
      </div>
    </>
  );
}

export default function SubjectsPage() {
  const [subjectId] = useState(readSubjectId);

  let view;
  if (subjectId === null) view = <ListView />;
  else if (Number.isNaN(subjectId)) view = <NotFound />;
  else view = <DetailView subjectId={subjectId} />;

  return (
    <div className="subjects-page flex min-h-screen flex-col bg-[#F5F5F5] text-[#1B2A23]">
      <Navbar />
      <main className="flex-1">{view}</main>
      <Footer />
    </div>
  );
}
