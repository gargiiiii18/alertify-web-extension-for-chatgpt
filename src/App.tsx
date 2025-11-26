import { useEffect, useState, type FormEvent } from "react"
function App() {

    const[setupDone, setSetupDone] = useState<boolean|null>(null);
    const[userPhoneNo, setUserPhoneNo] = useState("");
    const[affirmation, setAffirmation] = useState("");

    const affirmations:string[] = [
        "You’re doing great. 💙",
        "You’re amazing. 💙",
        "You’re not alone. 💙",
        "You matter. 💙",
        "Keep going—you’ve got this. 💙",
        "You’re stronger than you think. 💙",
        "Believe in yourself. 💙",
        "You’re enough. 💙",
        "One step at a time. 💙",
        "You’re important. 💙",
        "You’re brave. 💙",
        "You’re doing your best, and that’s enough. 💙",
        "Keep shining—you make a difference. 💙"
];

    const getDisplayText = () => {
      const index = Math.floor(Math.random()*affirmations.length);
      return affirmations[index];
    }

    useEffect(() => {
      setAffirmation((getDisplayText()));
      chrome.storage.sync.get("phoneNumber", ({phoneNumber}) => {
        if(phoneNumber) {
          setSetupDone(true);
          console.log(phoneNumber);
          
        }
      })
    }, []);

      const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // console.log(userPhoneNo);
    
        let formattedPhoneNo = userPhoneNo.trim();
        if(!formattedPhoneNo.startsWith("+91")){
          formattedPhoneNo = "+91" + formattedPhoneNo
        }
    
        chrome.storage.sync.set({phoneNumber : formattedPhoneNo}, () => {
          setSetupDone(true);
          alert("Saved phone number successfully");
        })

      }

  console.log(setSetupDone);
  
  if(setSetupDone === null) return <div>Loading...</div>

  if(setupDone){
    return (
      <main className="bg-blue-100">
        <div className="flex justify-center items-center w-80 h-95">
          <div className="flex flex-col justify-center items-center">
            <div>
              <img src="/assets/cute-gif-eevee.gif" alt="logo" />
            </div>
            {/* <h1 className="m-2 p-2 font-semibold text-blue-600 text-2xl">Pause. Take a deep breath.</h1> */}
          <h2 style={{ fontFamily: "'Indie Flower', cursive" }} className="m-2 p-2 font-indie font-semibold text-blue-600 text-xl">{affirmation}</h2>
          {/* <h2 className="m-2 p-2 font-semibold text-blue-600 text-xl">You're not alone 💙</h2> */}
          </div>
          </div>
          <footer className="m-2 p-2 text-md text-center text-blue-600">Made with love, Gargi 💌</footer>

    </main>
    )
  }
  else{

  return (
    <main className="bg-blue-100 w-80 h-95 flex flex-col items-center">
      <h1 className="m-2 p-2 font-semibold text-blue-600 text-2xl">Setup page</h1>
      <p className="text-sm p-4 text-blue-600">The phone number  you enter here must be verified on twilio. If it's not, please go to https://www.twilio.com/en-us and register yourself and then go to twilio.com/user/account/phone-numbers/verified verify the phone number you want your sos alerts to be sent on</p>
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
}

export default App
