import { RiDeleteBin6Fill } from "react-icons/ri";
function User({ item, deleteUser }) {
  const imgSrc = item.gender === "shai" ? "/boy.svg" : "/girl.svg";

  return (
    <li className="person-card">
      <div className="person-info">
        <img src={imgSrc} alt={item.gender} className="person-img" />
        <span className="person-name">{item.name}</span>
      </div>
      <span className="delete-btn" onClick={() => deleteUser(item.id)}>
        <RiDeleteBin6Fill size={30}/>
      </span>
    </li>
  );
}

export default User;
