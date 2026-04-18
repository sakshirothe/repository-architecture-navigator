import { useMemo, useState } from "react";
import { SendHorizontal } from "lucide-react";

function AskRepoPanel({ sampleQuestions }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const answerMap = useMemo(() => {
    return sampleQuestions.reduce((acc, item) => {
      acc[item.question.toLowerCase()] = item.answer;
      return acc;
    }, {});
  }, [sampleQuestions]);

  const handleAsk = () => {
    const normalized = question.trim().toLowerCase();
    if (!normalized) return;

    setAnswer(
      answerMap[normalized] ??
        "Mock response: Authentication and request flow are centered around `routes/auth.py` and `services/auth_service.py`. You can explore linked files in the File Insights section."
    );
  };

  return (
    <section id="ask-repo" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">Ask the Repo</h3>
      <p className="mt-1 text-sm text-slate-500">
        Ask natural language questions about architecture, ownership, and code behavior.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Where is authentication handled?"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
        <button
          type="button"
          onClick={handleAsk}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          <SendHorizontal className="h-4 w-4" />
          Ask
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {sampleQuestions.map((item) => (
          <button
            key={item.question}
            type="button"
            onClick={() => {
              setQuestion(item.question);
              setAnswer(item.answer);
            }}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
          >
            {item.question}
          </button>
        ))}
      </div>

      {answer && (
        <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">AI Answer</p>
          <p className="mt-1 leading-6">{answer}</p>
        </div>
      )}
    </section>
  );
}

export default AskRepoPanel;
