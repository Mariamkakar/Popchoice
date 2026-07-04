function QuestionsView({
  favoriteMovie,
  setFavoriteMovie,
  mood,
  setMood,
  tone,
  setTone,
  handleSubmit,
  loading,
}) {
  return (
    <section className="questions-card">
      <p className="small-title">AI MOVIE RECOMMENDATION</p>

      <h1>Find Your Next Favorite Movie</h1>

      <p className="subtitle">
        Tell us what you enjoy, and PopChoice will recommend a movie for you.
      </p>

      <form onSubmit={handleSubmit}>
        <label>What is your favorite movie and why?</label>

        <textarea
          required
          value={favoriteMovie}
          onChange={(e) => setFavoriteMovie(e.target.value)}
          placeholder="Example: I love Spider-Man because I enjoy exciting superhero stories..."
        />

        <label>Are you in the mood for something New or Classic?</label>

        <select required value={mood} onChange={(e) => setMood(e.target.value)}>
          <option value="">Select an option</option>
          <option value="new">New</option>
          <option value="classic">Classic</option>
        </select>

        <label>Would you like something Fun or Serious?</label>

        <select required value={tone} onChange={(e) => setTone(e.target.value)}>
          <option value="">Select an option</option>
          <option value="fun">Fun</option>
          <option value="serious">Serious</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "Finding Your Perfect Movie..." : "Recommend a Movie"}
        </button>
      </form>
    </section>
  );
}

export default QuestionsView;
