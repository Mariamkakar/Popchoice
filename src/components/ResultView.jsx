function ResultView({ result, goAgain }) {
  return (
    <section className="result-card">
      <p className="small-title">YOUR POPCHOICE RECOMMENDATION</p>

      <h1>{result.movie.title}</h1>

      <span className="year">{result.movie.release_year}</span>

      <div className="movie-description">
        <h3>About the movie</h3>
        <p>{result.movie.content}</p>
      </div>

      <div className="ai-explanation">
        <h3>Why this movie is perfect for you</h3>
        <p>{result.explanation}</p>
      </div>

      <button onClick={goAgain}>Go Again</button>
    </section>
  );
}

export default ResultView;
