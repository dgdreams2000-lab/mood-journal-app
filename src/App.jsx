import { useState } from 'react';

const moods = ['Happy', 'Calm', 'Focused', 'Tired', 'Excited'];

export default function App() {
  const [selectedMood, setSelectedMood] = useState('Happy');
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState([]);

  const addEntry = (event) => {
    event.preventDefault();
    if (!note.trim()) return;
    setEntries([{ mood: selectedMood, note }, ...entries]);
    setNote('');
  };

  return (
    <main className="wrapper">
      <section className="card">
        <h1>Mood Journal</h1>
        <form onSubmit={addEntry} className="form">
          <select value={selectedMood} onChange={(e) => setSelectedMood(e.target.value)}>
            {moods.map((mood) => <option key={mood}>{mood}</option>)}
          </select>
          <textarea rows="4" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write about your day..." />
          <button type="submit">Save Entry</button>
        </form>

        <div className="entries">
          {entries.map((entry, index) => (
            <article key={index} className="entry">
              <h3>{entry.mood}</h3>
              <p>{entry.note}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
