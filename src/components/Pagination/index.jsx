// components/Table.jsx
import { useState, useEffect } from "react";
import { fetchUsers } from "../utils/api";

const Table = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const rowsPerPage = 10;

  useEffect(() => {
    fetchUsers().then(setData);
  }, []);

  const filtered = data.filter((item) =>
    item.search.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * rowsPerPage;
  const paginated = filtered.slice(start, start + rowsPerPage);

  return (
    <div>
      <input
        placeholder="Search by name"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No matching data</p>
      ) : (
        <>
          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((item, i) => (
                <tr key={i}>
                  <td>{item.user_id}</td>
                  <td>{item.service_name}</td>
                  <td>{item.date}</td>
                  <td>{item.profit}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Prev
          </button>
          <button onClick={() => setPage(page + 1)}>
            Next
          </button>
        </>
      )}
    </div>
  );
};

export default Table;