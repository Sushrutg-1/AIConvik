import "../src/styles/App.css";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import Chatwindow from "./components/chatWindow/Chatwindow.jsx";
import { MyContext } from "./context/MyContext.jsx";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import LandingPage from "./pages/Landing/LandingPage.jsx";

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv4());
  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);

  const providerValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    prevChats,
    setPrevChats,
    newChat,
    setNewChat,
    allThreads,
    setAllThreads,
  };

  return (
    <MyContext.Provider value={providerValues}>
      <div className="app">
        <>
          {/* <Sidebar />
          <Chatwindow /> */}
          {/* <Login />      TEST LOGIN AND REGISTER */}
        </>
      </div>
          <LandingPage />
    </MyContext.Provider>
  );
}

export default App;
