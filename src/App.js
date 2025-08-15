import logo from './logo.svg';
import './App.css';
import React,{useState} from 'react'
import Body from './components/Body'

function App() {
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age.trim()) return;
  
    const newPerson = {
      id: Date.now(), 
      name,
      age
    };

    setPersons([...persons,newPerson]);
    setName("");
    setAge("");
  }
  const handleDelete = (id) => {
    setPersons(persons.filter(e => e.id !== id))
  };

  return (
    <div className="App">
    <form onSubmit={handleSubmit}>
      <input 
      type='text'
      placeholder="Nhập Họ tên"
      value={name}
      onChange = {(e)=>setName(e.target.value) }
      />
      <input 
      type='number'
      placeholder="Nhập tuổi"
      value={age}
      onChange = {(e)=>setAge(e.target.value)}
      />
      <button type="submit">Thêm</button>
    </form>

    <div>
      {persons.map((item)=>(
        <Body 
        key = {item.id}
        id = {item.id}
        name = {item.name}
        age = {item.age} 
        onDelete={handleDelete}

        />
      ))} 
    </div>

    </div>
  );
}

export default App;
