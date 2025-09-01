import react,{ useState } from 'react'
function Todolist(){
   
     const [todo,setTodo]=useState('');
      const [todoLists,setTodoLists]=useState([]);

    function add(){
        if(todo.trim()==='') return;
        setTodoLists([...todoLists, {id:Date.now(),text:todo,complete:false}]);
        setTodo('');
    }
    function toggleComplete(id){
        setTodoLists(todoLists.map((item)=>
        item.id===id? {...item,completed:!item.completed}:item))
    }
    function deleteTodo(id){
        setTodoLists(todoLists.filter((item)=>item.id!==id))
    }

    return(
    <div className='todolist'>
     <center>
        <div className='container'> 
        <h1 className='heading'>To-do-list</h1> 
        <input  style={{height : '30px'}} className="inputbox" type="text" placeholder="       Add task..." value={todo} onChange={(e)=>setTodo(e.target.value)} />
        <br></br>
        <button className='add-btn' onClick={add} >ADD</button>
        <br/>
        </div> 
        <hr></hr>
        <h1 className='Tasks'>Tasks</h1>
        <ul className='tasklist'>
            {todoLists.map((item)=>(
                <li key={item.id} 
                onClick={()=>toggleComplete(item.id)}
                style={{cursor:'pointer' , textDecoration:item.completed?'line-through':'none',}}>
                    <span className='task'>{item.text}</span> 
                    <>                                                        </>
                    <button className='delete' onClick={(e)=>{
                        e.stopPropagation();
                        deleteTodo(item.id);
                    }}>delete</button>
                </li>
                
                
            ))}
        </ul>
        </center>
     
    </div>
    );
}
export default Todolist