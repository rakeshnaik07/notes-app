import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteHandler = (index) => {
    const copyTask = [...task]
    copyTask.splice(index, 1)
    setTask(copyTask)
  }

  return (
    <div className='min-h-screen lg:flex bg-gradient-to-br from-black via-gray-900 to-black text-white'>

      {/* LEFT PANEL */}
      <form
        onSubmit={submitHandler}
        className='lg:w-1/2 p-10 flex flex-col gap-6 border-r border-white/10'
      >
        <h1 className='text-4xl font-bold tracking-tight'>Add Notes</h1>
        <p className='text-sm text-gray-400'>
          Write something you don’t want to forget.
        </p>

        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-3 w-full bg-black/40 border border-white/20 rounded-xl outline-none focus:border-white transition'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder='Enter Details'
          className='px-5 py-3 w-full h-40 bg-black/40 border border-white/20 rounded-xl outline-none resize-none focus:border-white transition'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className='mt-2 bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 active:scale-95 transition'>
          Add Note
        </button>
      </form>

      {/* RIGHT PANEL */}
      <div className='lg:w-1/2 p-10'>
        <h1 className='text-4xl font-bold mb-6 tracking-tight'>Your Notes</h1>

        <div className='flex flex-wrap gap-6 max-h-[75vh] overflow-y-auto pr-2 hide-scrollbar'>
          {task.map((elem, idx) => (
            <div
              key={idx}
              className='relative h-56 w-44 rounded-2xl p-4 text-black
                         bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)]
                         bg-cover shadow-xl hover:scale-105 transition'
            >
              <h3 className='font-bold mb-2 text-sm'>{elem.title}</h3>

              <p className='text-xs leading-snug line-clamp-4'>
                {elem.details}
              </p>

              <button
                onClick={() => deleteHandler(idx)}
                className='absolute bottom-3 right-3 text-[11px]
                           bg-black/80 text-white px-3 py-1
                           rounded-full hover:bg-black transition'
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App
