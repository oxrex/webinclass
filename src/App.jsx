import { useState, useEffect } from "react";
import Header from "./components/Header";
import PersonList from "./components/Personlist";
import AddForm from "./components/AddForm";
import "./App.css";

function App() {
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [data, setData] = useState([
    { id: 1, name: "ปูน", gender: "shai" },
    { id: 2, name: "เซฟ", gender: "ying" },
    { id: 3, name: "ออย", gender: "shai" },
    { id: 4, name: "นัด", gender: "ying" },
  ]);

  
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  function deleteUser(id) {
    setData(data.filter((user) => user.id !== id));
  }

  return (
    <div className={`App ${theme}`}>
      <Header title="My Application" theme={theme} setTheme={setTheme} />
      <main className="container">
        <AddForm data={data} setData={setData} />
        <PersonList data={data} deleteUser={deleteUser} theme={theme} />
      </main>
    </div>
  );
}

export default App;