import { useEffect, useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import axios from "axios";

function AIInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [askError, setAskError] = useState("");

  // ---------------------------------------
  // Fetch Executive Insights
  // ---------------------------------------
  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/ai/insights"
        );

        setInsights(response.data.insights || []);
      } catch (error) {
        console.error("AI Insights Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  // ---------------------------------------
  // Ask Your Data
  // ---------------------------------------
  const handleAsk = async (event) => {
    event.preventDefault();

    if (!question.trim()) {
      return;
    }

    try {
      setAsking(true);
      setAskError("");
      setAnswer("");

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/ask",
        {
          question: question.trim(),
        }
      );

      setAnswer(response.data.answer || "No answer available.");
    } catch (error) {
      console.error("Ask Your Data Error:", error);

      setAskError(
        error.response?.data?.detail ||
          "Unable to process your question."
      );
    } finally {
      setAsking(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
            <Bot className="text-blue-600" size={25} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              AI Executive Insights
            </h1>

            <p className="text-gray-500 mt-1">
              Business intelligence generated from your sales data.
            </p>
          </div>
        </div>
      </div>

      {/* --------------------------------------- */}
      {/* Ask Your Data */}
      {/* --------------------------------------- */}

      <section className="mb-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-blue-600" size={20} />

            <h2 className="text-xl font-semibold text-gray-800">
              Ask Your Data
            </h2>
          </div>

          <p className="text-sm text-gray-500 mb-5">
            Ask questions about your sales data using natural language.
          </p>

          <form
            onSubmit={handleAsk}
            className="flex flex-col md:flex-row gap-3"
          >
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="e.g. Which region has the highest revenue?"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <button
              type="submit"
              disabled={asking || !question.trim()}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              <Send size={18} />

              {asking ? "Thinking..." : "Ask"}
            </button>
          </form>

          {/* Answer */}
          {answer && (
            <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Bot
                  className="text-blue-600 shrink-0 mt-0.5"
                  size={20}
                />

                <div>
                  <p className="text-sm font-semibold text-blue-800 mb-1">
                    AI Answer
                  </p>

                  <p className="text-gray-700">
                    {answer}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {askError && (
            <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-700">
                {askError}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* --------------------------------------- */}
      {/* Executive Insights */}
      {/* --------------------------------------- */}

      <section>
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="text-blue-600" size={20} />

          <h2 className="text-xl font-semibold text-gray-800">
            Executive Insights
          </h2>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
            Generating insights...
          </div>
        ) : insights.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
            No insights available.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-600 p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <Sparkles
                      size={17}
                      className="text-blue-600"
                    />
                  </div>

                  <p className="text-gray-700 leading-relaxed">
                    {insight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AIInsights;