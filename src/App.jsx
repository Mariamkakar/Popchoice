import { useState } from "react";
import QuestionsView from "./components/QuestionsView";
import ResultView from "./components/ResultView";
import LoadingState from "./components/LoadingState";

import { createEmbedding } from "./utils/createEmbedding";
import { searchMovies } from "./utils/searchMovies";
import { generateExplanation } from "./utils/generateExplanation";

import "./App.css";

function App() {
  const [favoriteMovie, setFavoriteMovie] = useState("");
  const [mood, setMood] = useState("");
  const [tone, setTone] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const preferences = `
My favorite movie is: ${favoriteMovie}

I am looking for something ${mood}.

I want something ${tone}.
      `;

      const embedding = await createEmbedding(preferences);

      const movie = await searchMovies(embedding);

      if (!movie) {
        throw new Error("No movie recommendation was found.");
      }

      const explanation = await generateExplanation(preferences, movie);

      setResult({
        movie,
        explanation,
      });
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function goAgain() {
    setFavoriteMovie("");
    setMood("");
    setTone("");
    setResult(null);
    setError("");
  }

  return (
    <main className="app">
      <div className="background-shape shape-one"></div>
      <div className="background-shape shape-two"></div>

      <div className="container">
        <header>
          <h2 className="logo">PopChoice</h2>
          <p>Your AI Movie Advisor</p>
        </header>

        {loading && <LoadingState />}

        {!loading && !result && (
          <>
            <QuestionsView
              favoriteMovie={favoriteMovie}
              setFavoriteMovie={setFavoriteMovie}
              mood={mood}
              setMood={setMood}
              tone={tone}
              setTone={setTone}
              handleSubmit={handleSubmit}
              loading={loading}
            />

            {error && <p className="error-message">{error}</p>}
          </>
        )}

        {!loading && result && <ResultView result={result} goAgain={goAgain} />}
      </div>
    </main>
  );
}

export default App;
