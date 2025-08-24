import "./AddForm.css";
import { useState } from "react";

export default function AddForm(props) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("shai");
  const {data,setData} = props
  function saveData(e) {
    e.preventDefault();
    const user = {
      id:Math.floor(Math.random()*1000),
      name: name,
      gender: gender
    };
    console.log(user); 
    setData([...data,user])
    setName("")
    setGender("shai")
  }

  return (
    <div className="container">
      <form onSubmit={saveData}> 
        <label htmlFor="name">ชื่อประชากร</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="right-group">
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="shai">shai</option>
            <option value="ying">ying</option>
          </select>
          <button type="submit" className="btn-save"disabled={name.trim()===""}>
            บันทึก
          </button>
        </div>
      </form>
    </div>
  );
}
