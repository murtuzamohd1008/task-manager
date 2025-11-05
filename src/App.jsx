import { useDebugValue, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
function App() {
  const todo = 'todo';
  const doing = 'doing';
  const done = 'done';
  const [input, setInput] = useState('');
  const [task, setTask] = useState([]);
  const [dragItem, setDragItem] = useState(null);
  const [updatedItem,setUpdatedItem]=useState(null);
  const handlekeyDown = (e) => {
    if (e.key === 'Enter' && input.trim() !== '') {
      if(updatedItem){
        let copyTask=[...task];
        const obj={
          id:updatedItem.id,
          title:input,
          status:updatedItem.status
        }

        copyTask=copyTask.filter((item)=>item.id!==updatedItem.id);
        setTask((prev)=>[...copyTask,obj]);
        setUpdatedItem(null)
      }else{
      let obj = {
        id: Date.now(),
        title: input,
        status: todo,
      };
      setTask((prev) => [...prev, obj])
    }
      setInput('')
    }
  }

  const handleOnDrag = (e, item) => {
    setDragItem(item);
    
  }

  const handleOnDrop = (e) => {
    let status = e.target.getAttribute('data-status');
    if (status === todo) {
      handleDragDrop(status)
    }
    else if (status === doing) {
      handleDragDrop(status)
    }
    else if (status === done) {
      handleDragDrop(status);
    }

  }

  const handleDragDrop = (status) => {
    let copyTask = [...task];
    copyTask = copyTask.map((item) => {
      if (dragItem.id === item.id) {
        item.status = status;
      }
      return item;
    })
    setTask(copyTask);
    setDragItem(null)
  }

  const hadnleOnDragOver = (e) => {
    e.preventDefault();
  }

  const handleDelete = (id) => {
     let copyTask=[...task];
     copyTask=copyTask.filter((item)=>item.id!==id);
     setTask(copyTask)
  }

  const handleUpdate=(item)=>{
   setUpdatedItem(item);
   setInput(item.title)
  }
  return (
    <>
      <div className='container'>
        <div className='header'>
          <h1 className='h1'>
            task manager
          </h1>
          <input onKeyDown={handlekeyDown} onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='enter task' />
        </div>
        <div className='board'>
          <div className='todo'>
            <h1>{todo}</h1>
            <div className='items-parent'
              data-status={todo}
              onDragOver={hadnleOnDragOver}
              onDrop={handleOnDrop}
            >
              {
                task.length > 0 && task?.map((item) => {
                  return item.status === todo && (<div
                    draggable
                    onDragStart={(e) => handleOnDrag(e, item)}


                    className='items'>
                    <span>{item.title}</span>
                    <div className='span-item'>
                      <span onClick={()=>handleUpdate(item)} className='update'><MdEdit size={24} /></span>
                      <span onClick={() => handleDelete(item.id)} className='delete'><MdDelete size={24} /></span>
                    </div>
                  </div>)
                })
              }
            </div>

          </div>
          <div className='doing'>
            <h1>{doing}</h1>
            <div className='items-parent'
              data-status={doing}
              onDragOver={hadnleOnDragOver}
              onDrop={handleOnDrop}

            >
              {
                task.length > 0 && task?.map((item) => {
                  return item.status === doing && (<div
                    draggable

                    onDragStart={(e) => handleOnDrag(e, item)}

                    className='items'>
                    <span>{item.title}</span>
                    <div className='span-item'>
                      <span className='update'><MdEdit size={24} /></span>
                      <span onClick={() => handleDelete(item.id)} className='delete'><MdDelete size={24} /></span>
                    </div>
                  </div>)
                })
              }
            </div>

          </div>
          <div className='done'>
            <h1>{done}</h1>
            <div className='items-parent'
              data-status={done}
              onDragOver={hadnleOnDragOver}
              onDrop={handleOnDrop}
            >
              {
                task.length > 0 && task?.map((item) => {
                  return item.status === done && (<div
                    draggable
                    onDragStart={(e) => handleOnDrag(e, item)}
                    className='items'>
                    <span>{item.title}</span>
                    <div className='span-item'>
                      <span className='update'><MdEdit size={24} /></span>
                      <span onClick={() => handleDelete(item.id)} className='delete'><MdDelete size={24} /></span>
                    </div>
                  </div>)
                })
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
