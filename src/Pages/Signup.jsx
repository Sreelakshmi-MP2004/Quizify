// import { createUserWithEmailAndPassword } from 'firebase/auth'
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { auth } from "../Firebase"

// function Signup() {

//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       alert("Signup Successful!")
//       navigate("/login"); // go to login after signup
//     } catch (error) {
//       alert(error.message)
//     }
//   }

//   return (
//     <>
      
//       {/* Background Section */}
//       <div
//         style={{
//           backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkFVqBb_VAXT_WH0-VT_yBTqA2pxJl6Mn8rB5pCvvCUGQNA19m1GxefnLrSSEsU3Pe4N8&usqp=CAU')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "575px",
//         }}
//         className="d-flex justify-content-center align-items-center">

//         {/* Overlay for darker effect (optional) */}
//         <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

//         {/* Signup Box */}
//         <form onSubmit={handleSignup} className="card p-5 shadow-lg bg-transparent mt-2 mb-1 d-flex flex-column justify-content-between" style={{ width: "350px", zIndex: 1, height: "480px" }}>

          
//           <h3 className="text-center mb-0 fw-bold text-white">Sign Up</h3>

//           {/* Username */}
//           <div className="mb-2">
//             <label className="form-label fw-semibold text-white">Username</label>
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Enter your username"
//               onChange={(e) => setUsername(e.target.value)} 
//             />
//           </div>

//           {/* Email */}
//           <div className="mb-2">
//             <label className="form-label fw-semibold text-white">Email</label>
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Enter your email"
//                onChange={(e) => setEmail(e.target.value)} 
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-2">
//             <label className="form-label fw-semibold text-white">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               placeholder="Enter your password"
//                onChange={(e) => setPassword(e.target.value)} 
//             />
//           </div>

//           {/* Signup Button */}
//           <button type='submit' className="btn btn-warning w-100 mb-2 fw-semibold ">
//             SignUp
//           </button>

//           {/* Links */}
//           <div className="d-flex justify-content-between">
//             <a href="" className="text-decoration-none text-white">Already a user?</a>
//             <a href="/login" className="text-decoration-none text-white">Login</a>
//           </div>
//         </form>
//       </div>

//     </>
//   )
// }

// export default Signup
