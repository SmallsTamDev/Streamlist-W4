import React, { useState, useEffect  } from 'react';

function StreamList() {
  const [input, setInput] = useState('');
  const [streams, setStreams] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const lookupOnIMDb = (query) => {
  const encodedQuery = encodeURIComponent(query);
  const imdbUrl = `https://www.imdb.com/find?q=${encodedQuery}`;
  window.open(imdbUrl, '_blank');
};


useEffect(() => {
    try {
      const raw = localStorage.getItem('streams');
      if (raw) {
        const saved = JSON.parse(raw);
        setStreams(saved || []);
      }
    } catch (err) {
      console.error('Failed to load streams from localStorage', err);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('streams', JSON.stringify(streams));
  }, [streams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newStream = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };
    setStreams([...streams, newStream]);
    setInput('');
  };

  const toggleComplete = (id) => {
    setStreams((prev) =>
      prev.map((stream) =>
        stream.id === id ? { ...stream, completed: !stream.completed } : stream
      )
    );
  };

  const startEdit = (stream) => {
    setEditId(stream.id);
    setEditText(stream.text);
  };

  const saveEdit = (id) => {
    setStreams((prev) =>
      prev.map((stream) =>
        stream.id === id ? { ...stream, text: editText } : stream
      )
    );
    setEditId(null);
    setEditText('');
  };

  const deleteStream = (id) => {
    if (window.confirm('Delete this stream?')) {
      setStreams((prev) => prev.filter((stream) => stream.id !== id));
    }
  };

  return (
    <div className="streamlist">
      <h2>Welcome to StreamList</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your stream"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <ul className="stream-items">
        {streams.map((stream) => (
          <li key={stream.id} className="stream-item">
            <input
              type="checkbox"
              checked={stream.completed}
              onChange={() => toggleComplete(stream.id)}
            />
            {editId === stream.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={() => saveEdit(stream.id)}
                onKeyDown={(e) => {
                  if (e.key=== 'Enter') {

                  saveEdit(stream.id);
                  }
                }}
                autoFocus
              />
            ) : (
              <span
                style={{
                  textDecoration: stream.completed ? 'line-through' : 'none',
                }}
              >
                {stream.text}
              </span>
            )}
            <button onClick={() => startEdit(stream)} aria-label={`Edit ${stream.text}`}>🖊</button>
            <button onClick={() => deleteStream(stream.id)} aria-label={`Delete ${stream.text}`}>✖</button>
            <button onClick={() => lookupOnIMDb(stream.text)} aria-label={`Lookup ${stream.text} on IMDB`}>❔</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StreamList;
