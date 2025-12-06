import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [occupation, setOccupation] = useState("");
  const [speed, setSpeed] = useState("");
  const [editId, setEditId] = useState(null);

  //get
  const getData = () => {
    fetch("http://localhost:4001/get_all_runners")
      .then((res) => res.json())
      .then((info) => setData(info))
      .catch((error) => console.log(error.message));
  };

  //delete
  const deleteData = (id) => {
    fetch("http://localhost:4001/delete_runner/" + id, {
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getData();
      })
      .catch((error) => console.log(error.message));
  };

  //add
  const addData = (event) => {
    event.preventDefault();
    fetch("http://localhost:4001/add_runner", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        name,
        age,
        occupation,
        speed,
      }),
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getData();
      })
      .catch((error) => console.log(error.message));
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container">
      <h1 className="mb-5 mt-5">add runner</h1>
      <form className="mb-5 py-5" onSubmit={addData}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="age..."
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="occupation..."
          value={occupation}
          onChange={(e) => setOccupation(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="speed..."
          value={speed}
          onChange={(e) => setSpeed(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          send
        </button>
      </form>
      <h1>runner list</h1>

      <table className="table mb-5 pb-5">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">name</th>
            <th scope="col">age</th>
            <th scope="col">occupation</th>
            <th scope="col">speed</th>
            <th scope="col">update</th>
            <th scope="col">delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr scope="row" key={index} className="tr">
              <th>{index + 1}</th>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.occupation}</td>
              <td>{item.speed}</td>
              <td>
                <button className="btn btn-warning">edit</button>
              </td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteData(item.id)}
                >
                  delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
