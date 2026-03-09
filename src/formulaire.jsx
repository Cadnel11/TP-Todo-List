import { useState } from "react"

export default function Formulaire() {


  const [todo, setTodo] = useState("");
  const [alltask, setAlltask] = useState([]);


  const handleSubmit = (e)=> {
  e.preventDefault();

  if(todo.trim() === "") return;

  const data = {
    label: todo,
    isDone: false
  };

  setAlltask((prev) => [...prev, data]);
  setTodo("");
};
  
  const handleTaskDone =(index)=>{
      
      setAlltask(
        alltask.map((item, i) =>
          i === index ? {...item, isDone: !item.isDone} : item
        )
      );
  };



  const handleDelete = (index) => {
    setAlltask((prev)=>prev.filter((item,i)=> i!==index));
  }
  
  return (
    <div >
      <div className="flex items-center justify-center flex-col">
        <h1 className=" text-black font-bold text-3xl mb-5 mt-5">Todo Liste</h1>
        <form action="" >
          <div className="flex items-center justify-center flex-row gap-5 w-100 mb-8">
            <input type="text" className="to-white bg-slate-500 w-60 rounded-lg h-8" placeholder="Ajouter une tâche" name="text" value={todo} onChange={(e) => setTodo(e.target.value)}/>
            <button className="bg-blue-500 rounded-lg w-25 h-10 text-sm text-white cursor-pointer hover:bg-white hover:text-blue-500 transition: 0.5s" onClick={handleSubmit}>Ajouter</button>
          </div>


          <div className="flex flex-col gap-3">
            {
              alltask.map((item, index) =>{
                return (
                  <div className="flex items-center justify-between" key={index}>
                    {
                      item.isDone ? (
                        <>
                          <div className="flex items-center gap-3 opacity-50" onClick={()=> handleTaskDone(index)}>
                            <input type="checkbox" checked={item.isDone} color="#1d4ed8"></input>
                            <span className="line-through cursor-pointer">{item.label}</span>
                          </div>
                        </>
                      ) : (
                        
                        <div className="flex items-center gap-3 " onClick={()=> handleTaskDone(index)}>
                            <input type="checkbox" ></input>
                            <span className="cursor-pointer">{item.label}</span>
                        </div>
                      )
                    }
                      <button type="button" className="bg-red-500 rounded-lg w-25 h-10 text-sm text-white cursor-pointer" onClick={()=>handleDelete(index)}>Supprimer</button>
            </div>
                )
              })
            }
          </div>
          
        </form>
      </div>
    </div>
  )
}
