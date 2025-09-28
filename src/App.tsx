import React, { useState } from "react";

import Table from "./components/Table";
import Controls from "./components/Controls";

import { TableProvider } from "./context/TableProvider";

const App: React.FC = () => {
  const [M, setM] = useState(0);
  const [N, setN] = useState(0);
  const [X, setX] = useState(0);

  return (
    <div className="app">
      <div className="container">
        <h1>Frontend React Test Task</h1>
        <div className="inputs">
          <label>
            M:
            <input
              type="number"
              value={M}
              min={0}
              max={100}
              onChange={(e) => setM(+e.target.value)}
            />
          </label>
          <label>
            N:
            <input
              type="number"
              value={N}
              min={0}
              max={100}
              onChange={(e) => setN(+e.target.value)}
            />
          </label>
          <label>
            X:
            <input
              type="number"
              value={X}
              onChange={(e) => setX(+e.target.value)}
            />
          </label>
        </div>

        <TableProvider M={M} N={N} X={X}>
          <Controls />
          <Table />
        </TableProvider>
      </div>
    </div>
  );
};

export default App;
