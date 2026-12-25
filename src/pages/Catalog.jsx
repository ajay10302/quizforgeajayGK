import { useState } from "react";
import QuizCard from "../components/QuizCard.jsx";
import { quizzes } from "../data/quizzes.js";
import Banner from "../assets/images/bannersmall.webp";

export default function Catalog({ onStart }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const shown = quizzes.filter(
    (q) =>
      (category === "All" || q.category === category) &&
      q.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div className="">
        <img src={Banner} alt="" className="h-full w-full" />
      </div>
      <main className="max-w-7xl mx-auto px-4 pb-8 pt-4 space-y-6">
        <div>
          <h3 className="text-3xl font-bold text-black">
            Practice Assessments
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Timed quizzes across GK, Computer Science and Indian Polity.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {["All", "GK", "Computer", "Political"].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={
                  "px-3.5 py-1.5 rounded-xl text-sm font-medium cursor-pointer " +
                  (category === c
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700")
                }
              >
                {c}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quizzes..."
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm"
          />
        </div>
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} onStart={onStart} />
          ))}
        </section>
        {shown.length === 0 && (
          <p className="text-center text-slate-600">
            No quizzes match your filters.
          </p>
        )}
      </main>
    </>
  );
}
