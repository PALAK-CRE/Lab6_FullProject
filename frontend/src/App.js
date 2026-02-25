
import {useState,useEffect} from "react";
import axios from "axios";

function App() {

const [name,setName]=useState("");
const [roll,setRoll]=useState("");
const [branch,setBranch]=useState("");
const [students,setStudents]=useState([]);

const addStudent=async()=>{

await axios.post("http://localhost:3000/addStudent",{
name,
roll,
branch
});

alert("Student Added");
loadStudents();

}

const loadStudents=async()=>{

const res=await axios.get("http://localhost:3000/students");
setStudents(res.data)

}

useEffect(()=>{
loadStudents()
},[])

return (

<div>

<h1>Student Database</h1>

<input placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/>

<input placeholder="Roll"
onChange={(e)=>setRoll(e.target.value)}
/>

<br/>

<input placeholder="Branch"
onChange={(e)=>setBranch(e.target.value)}
/>

<br/>

<button onClick={addStudent}>
Add Student
</button>

<h2>Student List</h2>

{
students.map((s,i)=>(
<div key={i}>
{s.name} - {s.roll} - {s.branch}
</div>
))
}

</div>

)

}

export default App;
