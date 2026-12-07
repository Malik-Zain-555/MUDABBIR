import { useEffect, useState } from "react";
import PageShell from "../components/ui/PageShell";
import { LoadingState, NotFoundState } from "../components/ui/StatusMessage";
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
  return <LoadingState label={subjectsUi.loading} />;
}

function NotFound() {
  return (
    <NotFoundState
      title={subjectsUi.notFoundTitle}
      body={subjectsUi.notFoundBody}
      backHref="/subjects"
      backLabel={subjectsUi.backToList}
    />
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
    <PageShell>{view}</PageShell>
  );
}
