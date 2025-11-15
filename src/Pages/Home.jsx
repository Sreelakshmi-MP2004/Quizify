import React from 'react'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>

      <div className="min-h-screen bg-cover bg-center flex items-center justify-center mt-[70px]"
        style={{ backgroundImage: "url('https://media.istockphoto.com/id/857045822/vector/seamless-question-mark-background.jpg?s=612x612&w=0&k=20&c=ZnLPDOCb6Cbbigju-STZ6iCZnyjtZLkEj5bHhXRIumI=')", backgroundSize: 'cover' }}>

        {/* quote & button */} <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
        <div className="bg-white/70 backdrop-blur-md p-12 rounded-2xl shadow-2xl text-center mt-[70px] transition-all hover:scale-105 hover:shadow-yellow-400/50 duration-300">
          <h2 className="text-xl font-semibold mb-8 text-black">
            “WELCOME, CHALLENGER <br /> YOUR BRAIN'S NEW ADVENTURE BEGINS NOW!”
          </h2>
          <Link to="/quiz">
            <button type='button' className="btn btn-warning w-10 mb-2 fw-semibold">
            START QUIZ
          </button>
          </Link> <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
        </div>
      </div >

    </>
  )
}

export default Home
