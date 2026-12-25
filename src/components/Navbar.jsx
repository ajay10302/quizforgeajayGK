export default function Navbar({ role, onRoleChange }) {
  return (
    <header className="sticky top-0 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
            QF
          </div>
          <span className="font-semibold">QuizForge</span>
        </div>

        <div className="flex items-center gap-2.5">
          <label class="sr-only" for="role-switcher">
            Switch Role
          </label>
          <label className="text-sm text-slate-500">
            Role:{" "}
            <select
              value={role}
              onChange={(e) => onRoleChange(e.target.value)}
              className="border border-slate-200 rounded-xl px-2 py-1 text-slate-800 cursor-pointer"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <div class="hidden lg:flex items-center gap-2 pl-2 border-l border-[#E2E8F0]">
            <div class="text-right leading-tight">
              <div class="text-xs font-semibold text-slate-900">
                Aarav Sharma
              </div>
              <div class="text-[11px] text-slate-500">aarav@quizforge.dev</div>
            </div>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border bg-sky-50 text-sky-700 border-sky-200">
              Student
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
