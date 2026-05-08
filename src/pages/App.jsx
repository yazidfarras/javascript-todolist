import '../styles/App.css';
import Input from '../components/input.jsx';
import { useEffect, useState } from 'react';
import RadioGroup from '../components/radiogrup';
import Button from '../components/button.jsx';
import Card from '../components/card.jsx';


function App() {
  const [form, setForm] = useState({});
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  }
  );

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);

  const handleChange = (event) => {
    setForm({...form, [event.target.name]: event.target.value})
  };  
  const handleClick = ()=>{
    setTodos([...todos, form]);
    setForm({title:"", desc:"", status:"to do"});
  }
  

  return (
    <>
      <Input 
      label="Title" 
      name="title" 
      value={form.title} 
      onChange={handleChange} 
      placholder="Masukan Title..." 
      />

      <Input 
      label ="Description"
      placholder ="Masukkan description..."
      onChange={handleChange}
      value={form.desc}
      name = "desc"/>

      <RadioGroup
        label="status"
        name="status"
        options={["To do", "In Progress", "Done"]}
        value={form.status}
        onChange={handleChange}
      />

      <Button onClick={handleClick}>Submit</Button>

      <div>
        {todos.map((todo, i) => (
          <Card
            key={i}
            title={todo.title}
            desc={todo.desc}
            status={todo.status}
          />
        ))}
      </div>
      
    </>
  )
}

export default App;
