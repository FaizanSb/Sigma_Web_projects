import './App.css'
import './output.css'
import Navbar from './components/Navbar.jsx'
import Background from './components/Background.jsx'
import { useEffect, useState } from 'react'
import Footer from './components/Footer.jsx'
import PassOP from './components/PassOP.jsx'
import axios from 'axios'

function App() {

  const [website, setwebsite] = useState('');
  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [List, setList] = useState([]);

  // Fetch all passwords
  async function loadPasswords() {
    try {
      const res = await axios.get("http://localhost:5000/password/all");
      setList(res.data);
    } catch (error) {
      console.log("Error loading data:", error);
    }
  }

  useEffect(() => {
    // loadPasswords();
    async function fetchData() {

      await loadPasswords();
    }
    fetchData();
  }, []);

  // Add or Update data
  const saveData = async () => {
    if (editingId) {
      await axios.put(`http://localhost:5000/password/edit/${editingId}`, {
        website,
        username,
        password,
      });
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/password/add", {
        website,
        username,
        password,
      });
    }

    setwebsite('');
    setusername('');
    setpassword('');

    loadPasswords();
  };

  // Edit
  const startEdit = (item) => {
    setwebsite(item.website);
    setusername(item.username);
    setpassword(item.password);
    setEditingId(item._id);
  };

  // Delete
  const deleteData = async (id) => {
    const confirmMessage = window.confirm("Are you sure you want to delete this information?");
    if (!confirmMessage) return;

    await axios.delete(`http://localhost:5000/password/delete/${id}`);
    loadPasswords();
  };

  return (
    <>
      <Background />
      <Navbar />

      <PassOP />

      {/* MAIN INPUT FORM */}
      <div className="flex flex-col justify-center items-center mt-6 gap-4 px-4">

        <input
          type="text"
          placeholder="Enter Website URL"
          value={website}
          onChange={(e) => setwebsite(e.target.value)}
          className="bg-gray-100 border border-[#C3B9E8] w-full max-w-[600px] rounded-lg h-10 px-4 placeholder-gray-600 shadow-sm"
        />

        <div className="flex w-full max-w-[600px] gap-3">
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setusername(e.target.value)}
            className="bg-gray-100 border border-[#C3B9E8] w-2/3 rounded-lg h-10 px-4 placeholder-gray-600 shadow-sm"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="bg-gray-100 border border-[#C3B9E8] w-1/3 rounded-lg h-10 px-4 placeholder-gray-600 shadow-sm"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={saveData}
          disabled={website.length < 3 || username.length < 3 || password.length < 3}
          className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-medium text-white transition-all 
          ${website.length < 3 || username.length < 3 || password.length < 3
              ? "bg-pink-300 cursor-not-allowed"
              : "bg-[#FF5DA2] hover:bg-pink-600"} shadow-md`}
        >
          <lord-icon
            src="https://cdn.lordicon.com/rsbokaso.json"
            trigger="hover"
            style={{ width: "25px", height: "25px" }}
          ></lord-icon>

          <span>{editingId ? "Update" : "Save"}</span>
        </button>
      </div>

      {/* TITLE */}
      <h1 className="text-white font-bold text-xl px-6 mt-10">Your Passwords</h1>
      {List.length === 0 && (
        <h3 className="text-white text-lg px-6">No Passwords Saved Yet 😕</h3>
      )}

      {/* TABLE */}
      <div className="w-[90vw] max-w-[900px] mx-auto mt-6 bg-white rounded-xl shadow-xl overflow-hidden mb-36">
        <table className="w-full table-auto border-collapse">

          {/* Header */}
          <thead>
            <tr className="bg-[#FF5DA2] text-white text-left">
              <th className="py-3 px-4 font-semibold">Website</th>
              <th className="py-3 px-4 font-semibold">Username</th>
              <th className="py-3 px-4 font-semibold">Password</th>
              <th className="py-3 px-4 font-semibold text-center">Action</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-[#E9DFFC] text-black">
            {List.map((item) => (
              <tr
                key={item._id}
                className="border-b border-[#D2C9F7] hover:bg-[#dcd0ff] transition"
              >
                <td className="py-3 px-4">{item.website}</td>
                <td className="py-3 px-4">{item.username}</td>
                <td className="py-3 px-4">{item.password}</td>

                {/* Action Buttons */}
                <td className="py-3 px-4 flex items-center gap-3 justify-center">

                  {/* Edit */}
                  <button
                    onClick={() => startEdit(item)}
                    className="bg-white shadow p-2 rounded-xl hover:bg-[#FF5DA2] hover:text-white transition"
                  >
                    <lord-icon
                      src="https://cdn.lordicon.com/wloilxuq.json"
                      trigger="hover"
                      style={{ width: "30px", height: "30px" }}
                    ></lord-icon>
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => deleteData(item._id)}
                    className="bg-white shadow p-2 rounded-xl hover:bg-red-500 transition"
                  >
                    <lord-icon
                      src="https://cdn.lordicon.com/jmkrnisz.json"
                      trigger="hover"
                      style={{ width: "30px", height: "30px" }}
                    ></lord-icon>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}

export default App;
