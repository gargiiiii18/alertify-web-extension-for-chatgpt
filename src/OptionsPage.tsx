import { useEffect, useState, type FormEvent } from "react"
import { createRoot } from "react-dom/client";

const OptionsPage = () => {

  const[userPhoneNo, setUserPhoneNo] = useState("");

  useEffect(() => {
    chrome.storage.sync.get("phoneNumber", ({phoneNumber}) => {
      if(phoneNumber) setUserPhoneNo(phoneNumber.replace("+91", ""));
    });
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let formattedPhoneNo = userPhoneNo.trim();
    if(!formattedPhoneNo.startsWith("+91")){
      formattedPhoneNo = "+91" + formattedPhoneNo
    }

    chrome.storage.sync.set({phoneNumber : formattedPhoneNo}, () => {
      alert("Saved phone number successfully");
      window.location.href = chrome.runtime.getURL("index.html");
    })

  }

  return (  
    <main className="bg-blue-100 w-80 h-95 flex flex-col items-center">
      <h1 className="m-2 p-2 font-semibold text-blue-600 text-2xl">Setup page</h1>
      <p className="text-sm p-4 text-blue-600">The phone number  you enter here must be registered on twilio. If it's not, please go to https://www.twilio.com/en-us and register your phone number</p>
       <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-8">
        <div className="flex justify-center gap-3 items-center">
        <label className="text-sm text-blue-600 font-semibold">Phone Number</label>
        <input value={userPhoneNo} onChange={(e) => setUserPhoneNo(e.target.value)} placeholder="Enter without (+91)" className="rounded-xl bg-gray-100 border border-blue-600 shadow-xs shadow-blue-700 px-2 py-1 text-sm" type="text" />
        </div>
        <button className="bg-blue-500 px-1.5 py-0.5 rounded-xl text-white font-semibold shadow-xs shadow-blue-700 w-20" type="submit">Save</button>
       </form>
    </main>
  )
}

const container = document.getElementById("root");
createRoot(container!).render(<OptionsPage/>)

export default OptionsPage