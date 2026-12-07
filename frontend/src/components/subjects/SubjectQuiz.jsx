import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, CircleX, ListChecks, RotateCcw } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import SectionHeading from "./SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { btnPrimary, surfaceCard } from "../ui/classes";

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
    body = <p className="text-ink/70">{subjectsUi.quizEmpty}</p>;
  } else if (!quiz) {
    body = (
      <>
        <p className="text-ink/80">{subjectsUi.quizIntro(questions.length)}</p>
        <button type="button" onClick={start} className={`${btnPrimary} mt-5`}>
          {subjectsUi.quizStart}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </>
    );
  } else if (done) {
    body = (
      <motion.div
        key="done"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
        role="status"
      >
        <p className="text-2xl font-extrabold text-emerald-deep">{subjectsUi.quizScore(score, quiz.length)}</p>
        <div className="mx-auto mt-4 h-3 max-w-sm overflow-hidden rounded-full bg-sage-tint">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-rich to-gold-accent"
            initial={{ width: 0 }}
            animate={{ width: `${(score / quiz.length) * 100}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <button type="button" onClick={start} className={`${btnPrimary} mt-6`}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {subjectsUi.quizRetry}
        </button>
      </motion.div>
    );
  } else {
    const q = quiz[index];
    const answered = picked !== null;
    const right = picked === q.correctAnswer;
    body = (
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={q.key}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
        >
          <div className="mb-3 flex items-center justify-between text-sm font-semibold text-emerald-rich">
            <span>{subjectsUi.quizProgress(index + 1, quiz.length)}</span>
            <span className="rounded-full bg-sage-tint px-2.5 py-0.5 text-xs">{q.ref}</span>
          </div>
          <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-sage-tint" aria-hidden="true">
            <motion.div
              className="h-full rounded-full bg-emerald-rich"
              initial={false}
              animate={{ width: `${((index + (answered ? 1 : 0)) / quiz.length) * 100}%` }}
            />
          </div>
          <p className="text-lg font-semibold text-ink">{q.questionText}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {q.options.map((opt) => {
              let state = "border-emerald-deep/15 bg-surface hover:-translate-y-0.5 hover:border-emerald-deep hover:bg-sage-tint hover:shadow-md";
              if (answered && opt === q.correctAnswer) state = "border-emerald-rich bg-sage-tint text-emerald-deep";
              else if (answered && opt === picked) state = "border-red-400 bg-red-50 text-red-800";
              else if (answered) state = "border-emerald-deep/10 bg-surface opacity-60";
              return (
                <li key={opt}>
                  <motion.button
                    type="button"
                    onClick={() => choose(opt)}
                    disabled={answered}
                    whileTap={answered ? undefined : { scale: 0.97 }}
                    className={`flex h-full w-full items-center gap-2 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-emerald-deep disabled:cursor-default ${state}`}
                  >
                    {answered && opt === q.correctAnswer && <CircleCheck className="h-5 w-5 shrink-0 text-emerald-rich" aria-hidden="true" />}
                    {answered && opt === picked && !right && <CircleX className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />}
                    {opt}
                  </motion.button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="mt-4 min-h-6">
            {answered && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-sm font-bold ${right ? "text-emerald-rich" : "text-red-700"}`}
              >
                {right ? subjectsUi.quizCorrect : subjectsUi.quizIncorrect}
              </motion.p>
            )}
          </div>
          {answered && (
            <button type="button" onClick={next} className={`${btnPrimary} mt-3`}>
              {index + 1 < quiz.length ? subjectsUi.quizNext : subjectsUi.quizFinish}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <RevealOnScroll as="section" aria-labelledby="subject-quiz" className={`${surfaceCard} border-gold-accent/30`}>
      <SectionHeading id="subject-quiz" icon={ListChecks} title={subjectsUi.quizTitle(subjectName)} />
      {body}
    </RevealOnScroll>
  );
}
