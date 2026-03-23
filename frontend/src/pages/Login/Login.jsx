import React from "react";

function Login() {
  return (
    <>
      <section>
        <div>
          <form action="http://localhost:8080/auth/register" method="POST">
            <label htmlFor="name">Name : </label>
            <input type="text" placeholder="Enter Name" id="name" name="name" />
            <label htmlFor="username">Username : </label>
            <input
              type="text"
              placeholder="Enter Username"
              id="username"
              name="username"
            />
            <label htmlFor="password">Password : </label>
            <input
              type="text"
              placeholder="Enter Password"
              id="password"
              name="password"
            />
            <button> Register</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Login;
