import { useState } from "react";
import { subjectsUi } from "../../data/subjectsData";
import SectionHeading from "./SectionHeading";

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// AYAT_QUESTIONS rows -> quiz items with shuffled options. Called from click
// handlers only, so render stays pure.
function buildQuiz(questions) {
  return shuffle(questions).map((q) => ({
    key: `${q.ayatId}-${q.questionNo}`,
    ref: `${Math.floor(q.ayatId / 1000)}:${q.ayatId % 1000}`,
    questionText: q.questionText,
    correctAnswer: q.correctAnswer,
    options: shuffle([q.correctAnswer, q.distractor1, q.distractor2, q.distractor3].filter(Boolean)),
  }));
}

const btn =
  "rounded-full px-5 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]";

export default function SubjectQuiz({ subjectName, questions }) {
  const [quiz, setQuiz] = useState(null); // null = not started
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    setQuiz(buildQuiz(questions));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  const choose = (option) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === quiz[index].correctAnswer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 < quiz.length) {
      setIndex(index + 1);
      setPicked(null);
    } else {
      setDone(true);
    }
  };

  let body;
  if (questions.length === 0) {
    body = <p className="text-[#1B2A23]/70">{subjectsUi.quizEmpty}</p>;
  } else if (!quiz) {
    body = (
      <>
        <p className="text-[#1B2A23]/80">{subjectsUi.quizIntro(questions.length)}</p>
        <button type="button" onClick={start} className={`${btn} mt-5 bg-[#0F3D2E] text-white hover:bg-[#17513E]`}>
          {subjectsUi.quizStart}
        </button>
      </>
    );
  } else if (done) {
    body = (
      <div className="text-center" role="status">
        <p className="text-2xl font-bold text-[#0F3D2E]">{subjectsUi.quizScore(score, quiz.length)}</p>
        <div className="mx-auto mt-4 h-3 max-w-sm overflow-hidden rounded-full bg-[#E3EFE8]">
          <div className="h-full rounded-full bg-[#0F3D2E]" style={{ width: `${(score / quiz.length) * 100}%` }} />
        </div>
        <button type="button" onClick={start} className={`${btn} mt-6 bg-[#0F3D2E] text-white hover:bg-[#17513E]`}>
          {subjectsUi.quizRetry}
        </button>
      </div>
    );
  } else {
    const q = quiz[index];
    const answered = picked !== null;
    const right = picked === q.correctAnswer;
    body = (
      <div>
        <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[#17513E]">
          <span>{subjectsUi.quizProgress(index + 1, quiz.length)}</span>
          <span className="rounded-full bg-[#E3EFE8] px-2.5 py-0.5 text-xs">{q.ref}</span>
        </div>
        <p className="text-lg font-semibold text-[#1B2A23]">{q.questionText}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {q.options.map((opt) => {
            let state = "border-[#0F3D2E]/20 bg-white hover:border-[#0F3D2E] hover:bg-[#E3EFE8]";
            if (answered && opt === q.correctAnswer) state = "border-[#17513E] bg-[#E3EFE8] text-[#0F3D2E]";
            else if (answered && opt === picked) state = "border-red-400 bg-red-50 text-red-800";
            else if (answered) state = "border-[#0F3D2E]/10 bg-white opacity-60";
            return (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => choose(opt)}
                  disabled={answered}
                  className={`h-full w-full rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F3D2E] disabled:cursor-default ${state}`}
                >
                  {answered && opt === q.correctAnswer && <span aria-hidden="true">✓ </span>}
                  {answered && opt === picked && !right && <span aria-hidden="true">✗ </span>}
                  {opt}
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="mt-4 min-h-6">
          {answered && (
            <p className={`text-sm font-bold ${right ? "text-[#17513E]" : "text-red-700"}`}>
              {right ? subjectsUi.quizCorrect : subjectsUi.quizIncorrect}
            </p>
          )}
        </div>
        {answered && (
          <button type="button" onClick={next} className={`${btn} mt-3 bg-[#0F3D2E] text-white hover:bg-[#17513E]`}>
            {index + 1 < quiz.length ? subjectsUi.quizNext : subjectsUi.quizFinish}
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-labelledby="subject-quiz" className="rounded-2xl border-2 border-[#0F3D2E]/15 bg-white p-6 shadow-sm sm:p-8">
      <SectionHeading id="subject-quiz" title={subjectsUi.quizTitle(subjectName)} />
      {body}
    </section>
  );
}
