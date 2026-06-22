import { useState } from 'react'
import Navbar from './components/navbar'
import './App.css'
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
function App() {

  const [todo, setTodo] = useState('')

  const [todos, setTodos] = useState(()=>{
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [showFinished, setShowFinished] = useState(true)

  // let localStorageFun = () => {
  //   localStorage.setItem('todos', JSON.stringify(todos))
  // }

  useEffect(() => {
    // localStorageFun()
    localStorage.setItem('todos', JSON.stringify(todos))
    // alert("Now i am in writing useffect")
  }, [todos])


  const handleEdit = (id) => {
    console.log('edit')
    let editedTodo = todos.find(item => item.id === id)
    setTodo(editedTodo.todo)
    setTodos(todos.filter(item => item.id !== id))

  }

  const handleDelete = (e) => {
    console.log('delete')
    let id = e;
    let confirmMessage = confirm("Do You Really want to delete this todo")
    if (confirmMessage) {
      const updatedTodos = todos.filter((item) => item.id !== id);
      setTodos(updatedTodos);
    } else {
      setTodos(todos)
    }


  }

  const handleAdd = () => {
    console.log('add')
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo('')
    console.log(todos)
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckBox = (e) => {
    let id = e.target.name;
    const updatedTodos = todos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted }
      }
      return item;
    });
    setTodos(updatedTodos);
  };

  const toggleShowFinished = () => {
    setShowFinished(!showFinished)
  }


  return (
    <>
      <Navbar />
     <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] w-1/2 max-sm:w-full max-sm:mx-4 max-md:w-2/3 lg:w-2/3">

        <h1 className="font-bold text-2xl">Your Todo's</h1>

        {/* Add Todo Section */}
        <div className="addtodo my-3">
          <h2 className="text-lg font-semibold mb-2">Add a Todo</h2>
          <div className="input flex flex-col gap-4 ">
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-300"
              placeholder="Add a todo"
              onChange={handleChange}
              value={todo}
            />
            <button
              className="bg-violet-800 hover:bg-violet-950 p-3 py-1 rounded-md text-white font-bold disabled:bg-gray-400 disabled:cursor-not-allowed w-full"
              onClick={handleAdd} disabled={todo.length < 3}
            >
              Submit
            </button>
          </div>

        </div>
        <input type="checkbox" checked={showFinished} onChange={toggleShowFinished} /> Show Finished
        {/* Todos List */}
        <h2 className="text-lg font-bold mt-6 mb-2">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <h1 className="text-lg font-semibold">No Todos Found</h1>}
          {todos.map((item, index) => (
            (showFinished || !item.isCompleted) && <div
              key={index}
              className='todo flex justify-between items-center bg-white p-3 rounded-md shadow-lg my-2'>

              <input type="checkbox" onChange={handleCheckBox} name={item.id} value={todo.isCompleted} />

              <h1 className={`text-lg font-medium ${item.isCompleted ? 'line-through text-gray-400' : ''}`}>
                {item.todo}
              </h1>

              <div className="buttons flex">
                <button
                  className="bg-violet-800 hover:bg-violet-950 p-3 py-1 rounded-md text-white mx-2 font-bold"
                  onClick={() => handleEdit(item.id)}
                >
                  Edit
                </button>
                <button
                  className="bg-violet-800 hover:bg-violet-950 p-3 py-1 rounded-md text-white mx-2 font-bold"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </>

    // <div className="bg-gray-900 h-screen flex justify-center items-center">
    //   <h1 className="text-5xl font-bold text-yellow-500 underline">
    //     Hello Faizan Bhatti!
    //   </h1>
    // </div>
  )
}

export default App
