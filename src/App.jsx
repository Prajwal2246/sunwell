import "./App.css";

function App() {
  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-slate-100">
        <div className="flex gap-2">
          <p className="bg-slate-400 hover:bg-slate-600 transition duration-300 rounded-xl px-4 py-1 text-slate-900 hover:text-white font-semibold cursor-pointer">
            home
          </p>
          <p className="bg-slate-400 hover:bg-slate-600 transition duration-300 rounded-xl px-4 py-1 text-slate-900 hover:text-white font-semibold cursor-pointer">
            About
          </p>
          <p className="bg-slate-400 hover:bg-slate-600 transition duration-300 rounded-xl px-4 py-1 text-slate-900 hover:text-white font-semibold cursor-pointer">
            Contact
          </p>
          
        </div>

        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2 rounded-xl transition-transform duration-300 hover:scale-105">
          Login
        </button>
      </header>z

      <main className="flex flex-col md:flex-row min-h-[80vh] gap-8 p-6">
        <div className="md:w-2/3">
          <h4 className="text-2xl font-bold mb-4">Hello Friend</h4>
          <p className="text-slate-700 leading-relaxed text-sm md:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
          <img src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGV2ZWxvcG1lbnR8ZW58MHx8MHx8fDA%3D" alt="" />
        </div>

        <div className="md:w-1/3 bg-slate-100 p-6 rounded-xl  border">
          <p className="text-sm text-slate-600 ">here we can add</p>
        </div>
      </main>

      <footer className="flex flex-col md:flex-row justify-between gap-8 p-8 bg-slate-100">
        <div className="md:w-1/3">
          <h3 className="font-bold text-2xl mb-3">Tejas</h3>
          <p className="text-sm text-slate-600">
            Crafting high-performance digital learning solutions with precision,
            clarity, and futuristic designs.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">Explore</h3>
          <p className="bg-slate-200 hover:bg-slate-300 transition rounded-xl px-4 py-1 font-semibold cursor-pointer mb-2">
            About us
          </p>
          <p className="bg-slate-200 hover:bg-slate-300 transition rounded-xl px-4 py-1 font-semibold cursor-pointer">
            Blog
          </p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">Useful Links</h3>
          <p className="bg-slate-200 hover:bg-slate-300 transition rounded-xl px-4 py-1 font-semibold cursor-pointer mb-2">
            Privacy Policy
          </p>
          <p className="bg-slate-200 hover:bg-slate-300 transition rounded-xl px-4 py-1 font-semibold cursor-pointer">
            Terms and Conditions
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
