// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// import { signInWithEmailAndPassword } from "firebase/auth"
// import { auth } from "../Firebase"

// function Login() {
  
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       navigate("/quiz"); // go to home page after login
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <>
//       {/* Background Section */}
//       <div
//         style={{
//           backgroundImage: "url('https://cdn.vectorstock.com/i/500p/99/19/neon-quiz-sign-question-mark-glow-vector-30239919.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           height: "575px",
//         }}
//         className="d-flex justify-content-center align-items-center">

//         {/* Overlay for darker effect (optional) */}
//         <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

//         {/* Login Box */}
//         <form onSubmit={handleLogin} className="card p-5 shadow-lg bg-transparent mt-5 mb-1" style={{ width: "350px", zIndex: 1, height: "450px" }}>
//           <h3 className="text-center mb-4 fw-bold text-white">Login</h3>

//           {/* Email */}
//           <div className="mb-3">
//             <label className="form-label fw-semibold text-white">Email</label>
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Enter your email"
//               onChange={(e) => setEmail(e.target.value)} 
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-3">
//             <label className="form-label fw-semibold text-white">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               placeholder="Enter your password"
//                onChange={(e) => setPassword(e.target.value)} 
//             />
//           </div>

//           {/* Login Button */}
//           <button type='submit' className="btn btn-warning w-100 mb-3 fw-semibold ">
//             Login
//           </button>

//           {/* Links */}
//           <div className="d-flex justify-content-between">
//             <a href="/signup" className="text-decoration-none text-white">Signup</a>
//             <a href="" className="text-decoration-none text-white">Forgot Password?</a>
//           </div>
//         </form>
//       </div>
//     </>
//   )
// }

// export default Login
