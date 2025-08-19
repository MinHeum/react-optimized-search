import React, { useState, useEffect, useRef } from "react";
import { faker } from "@faker-js/faker";
import SearchList from "./SearchList";

// 더 현실적인 데이터 생성
const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: faker.person.fullName(),
  email: faker.internet.email(),
  company: faker.company.name(),
  phone: faker.phone.number(),
  city: faker.location.city(),
  country: faker.location.country(),
  jobTitle: faker.person.jobTitle(),
}));

function App() {
  const [query, setQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState(items);
  const workerRef = useRef(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL("./worker.js", import.meta.url));
    workerRef.current.onmessage = (e) => {
      setFilteredItems(e.data);
    };

    return () => {
      workerRef.current.terminate();
    };
  }, []);

  useEffect(() => {
    workerRef.current.postMessage({ items, query });
  }, [query]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Optimized Search List</h1>
      <input
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginBottom: 20, width: "100%", padding: 8 }}
      />
      <SearchList items={filteredItems} />
    </div>
  );
}

export default App;
