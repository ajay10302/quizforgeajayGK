const badge = {
  GK: "bg-amber-50 text-amber-700 border-amber-200",
  Computer: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Political: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function QuizCard({ quiz, onStart }) {
  const points = quiz.questions.reduce((sum, q) => sum + q.points, 0);
  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col hover:border-indigo-300">
      <div className="flex justify-between mb-3 text-xs font-medium">
        <span
          className={
            "px-2.5 py-0.5 rounded-full border " + badge[quiz.category]
          }
        >
          {quiz.category}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
          {quiz.difficulty}
        </span>
      </div>
      <h2 className="text-lg font-semibold">{quiz.title}</h2>
      <p className="text-sm text-slate-600 mt-1 flex-1">{quiz.description}</p>
      <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-100">
        {quiz.questions.length} Questions, {quiz.minutes} Mins, {points} Pts
      </p>
      <button
        onClick={() => onStart(quiz)}
        className="mt-4 self-end px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
      >
        Start Quiz
      </button>
    </article>
  );
}
