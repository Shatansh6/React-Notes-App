import { useState } from "react";
import { X } from "lucide-react";
function App() {
  const [title, setTitle] = useState("");
  const [details, setdetails] = useState("");
  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    console.log(copyTask);
    setTask(copyTask);
    setTitle("");
    setdetails("");
  };
  function deleteNote(idx){
    const copytask = [...task];
    copytask.splice(idx,1);
    setTask(copytask);
  }
  return (
    <div className=" lg:flex flex-row items-center h-screen bg-black">
      <div className="lg:w-[50%] p-[20px]">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col gap-5 items-start justify-between py-20"
        >
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 py-2 border-2 rounded text-white w-full"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            type="text"
            placeholder="Write Details"
            className="px-5 py-2 border-2 rounded text-white h-35 w-full"
            value={details}
            onChange={(e) => {
              setdetails(e.target.value);
            }}
          />
          <button className="bg-white active:bg-gray-300 text-black h-15 w-full rounded">
            Add Notes
          </button>
        </form>
      </div>
      <div className="bg-[#021a46] flex flex-col h-full lg:w-[50%]">
        <h1 className="w-full font-bold text-white absolute z-10 p-5">
          YOUR NOTES
        </h1>
        <div className="my-10 bg-[#021a46] h-full flex flex-row flex-wrap gap-5 overflow-auto p-5">
          {task.map(function (elem,idx) {
  return (
    <div key={idx}
      className="relative h-[300px] w-[250px] bg-[url('https://static.vecteezy.com/system/resources/previews/010/793/873/non_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] rounded-3xl p-10 bg-cover bg-center overflow-y-scroll scrollbar-hide"
    >
      {/* Title bar (sticky) */}
      <div className="sticky top-0 flex items-center justify-between bg-opacity-70 backdrop-blur-sm">
        <h1 className="font-bold text-lg">{elem.title}</h1>
        <button onClick={ ()=>{
          deleteNote(idx);
        }} className="bg-[rgb(255,3,19)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:scale-110 transition">
          <X size={12} />
        </button>
      </div>

      {/* Details text */}
      <p className="mt-5 z-0">{elem.details}</p>
    </div>
  );
})}

        </div>
      </div>
    </div>
  );
}
export default App;
