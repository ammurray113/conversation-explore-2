import React, { useState, useEffect } from "react";
import conversationsData from "../conversations-1.0.json";
import SankeyDiagram from "./SankeyDiagram";

function App() {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(conversationsData);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setFiltered(
      conversationsData.filter((conv) =>
        conv.id.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>Sankey Conversation Explorer</h1>
      <input
        type="text"
        placeholder="Search conversation ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, fontSize: 16, marginBottom: 16 }}
      />
      <div style={{ marginBottom: 16 }}>
        {filtered.map((conv) => (
          <div
            key={conv.id}
            style={{
              padding: 8,
              background: selected && selected.id === conv.id ? "#e0f7fa" : "#f5f5f5",
              marginBottom: 4,
              cursor: "pointer",
              borderRadius: 4,
            }}
            onClick={() => setSelected(conv)}
          >
            <b>{conv.id}</b> &mdash; {conv.timestamp}s, {conv.steps.length} steps
          </div>
        ))}
      </div>
      {selected ? (
        <div>
          <h2>Conversation: {selected.id}</h2>
          <SankeyDiagram steps={selected.steps} timestamp={selected.timestamp} />
          <div style={{ width: "100%", height: 40, position: "relative", background: "#f0f0f0", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span>Duration: {selected.timestamp} seconds</span>
          </div>
        </div>
      ) : (
        <div style={{ color: "#888", textAlign: "center", marginTop: 48 }}>
          Select a conversation to view its Sankey diagram.
        </div>
      )}
    </div>
  );
}

export default App;