
chrome.runtime.onMessage.addListener(async (msg) => {
    if(msg.type === "USER_MESSAGE"){
        console.log("Background received: "+msg.text);
        
          (async () => {
        try {
            const res = await fetch("http://localhost:3000/moderation", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify({text: msg.text})
            });
            const data = await res.json();
            // console.log(data.flagged);
            if(data.flagged){
            chrome.storage.sync.get("phoneNumber", async ({phoneNumber}) => {
                if(!phoneNumber) return;
            
                try {
                    const res = await fetch("http://localhost:3000/alert", {
                    method: "POST",
                    headers: {
                        "Content-Type" : "application/json"
                    },
                    body: JSON.stringify({userPhoneNo: phoneNumber, flaggedMessage: msg.text})
            });

               const data = await res.json();
               console.log(data);
               
                
                } catch (error) {
                    console.log(error);
                }
                })
            }
            
        } catch (error) {
            console.log(error);
            
        } 
            })();

            return true;
    }
})