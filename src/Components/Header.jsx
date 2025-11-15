import { Button, Tooltip } from "@mui/material";

import React from "react";

function Header() {

  const intro = "Welcome to Quizify, where learning meets fun. Dive into exciting quizzes, compete with yourself, and boost your knowledge. Play smart, score high, and become a quiz champion."

  return (
    <nav className="navbar navbar-expand-lg bg-primary">
      <div className="container-fluid">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img
            src="https://p1.hiclipart.com/preview/959/488/1013/question-mark-user-profile-person-pink-logo-heart-png-clipart.jpg"
            alt="Logo"
            width="30"
            height="30"
            className="d-inline-block align-text-top me-2"

          /> <b>
          Quizify
        </b> </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Button className="nav-link active" aria-current="page" href="/" color="inherit">
                Home
              </Button>
            </li>
            {/* <li className="nav-item">
              <Button className="nav-link" href="/login" color="inherit">
                Login
              </Button>
            </li> */}

            <Tooltip title={intro}>
              <Button color="inherit" >
                About
              </Button>
            </Tooltip>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
