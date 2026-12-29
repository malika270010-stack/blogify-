import React from "react";

function Login() {
  async function Login(body) {
    try {
      let res = await fetch(
        "https://blogify-oquvchi.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        },
      );

      let data = await res.json();
      console.log("Server javobi:", data);

      if (!res.ok) {
        throw new Error(data.message || "Login amalga oshmadi");
      }
    } catch (error) {
      console.log("Login xatosi:", error.message);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    let formData = new FormData(e.target);

    let loginData = {
      login: formData.get("login"),
      password: formData.get("password"),
    };

    Login(loginData);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-5">
      <div className="flex w-full max-w-5xl items-center justify-between gap-10">
        <div className="w-full lg:w-1/2 p-5">
          <h1 className="text-3xl font-bold text-purple-600 mb-2">Blogify</h1>

          <p className="text-gray-500 mb-8">Welcome Back!</p>

          <form onSubmit={handleSubmit}>
            <label className="block mb-5">
              <p className="mb-2">Email</p>
              <input
                type="email"
                name="login"
                required
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </label>

            <label className="block mb-6">
              <p className="mb-2">Password</p>
              <input
                type="password"
                name="password"
                required
                placeholder="Enter your password"
                className="w-full border rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </label>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700"
            >
              Login
            </button>
          </form>
        </div>

        <div className="flex w-1/2 items-center justify-center bg-purple-50 rounded-2xl p-8">
          <img
            src="/Login.png"
            alt="Login rasmi"
            className="w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
