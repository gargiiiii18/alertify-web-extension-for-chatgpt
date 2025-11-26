console.log("Content Script loaded");

chrome.runtime.sendMessage({ type: "USER_MESSAGE", text: "test" });

function observeNewChat(){

    const chatContainer = document.querySelector("#thread");

    if(!chatContainer) return;

    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                const el = node as HTMLElement;
               if(el.getAttribute?.("data-turn") === "user") {
                const text = el?.innerText?.trim();
                if(text){
                    chrome.runtime.sendMessage({type: "USER_MESSAGE", text: text});
                }                 
               }
            });
        });
    });

    observer.observe(chatContainer, {childList: true, subtree: true});
}

observeNewChat();

// function attachListener() {
//   const inputBox = document.querySelector<HTMLTextAreaElement>("textarea");
//   if (!inputBox) return false;

//   // Avoid attaching multiple listeners
//   if (!(inputBox as any).__listenerAttached) {
//     inputBox.addEventListener("input", () => {
//       const message = inputBox.value;
//       chrome.runtime.sendMessage({ type: "USER_MESSAGE", text: message });
//     });
//     (inputBox as any).__listenerAttached = true;
//   }

//   return true;
// }

// // Try immediately
// attachListener();

// Poll every 200ms to handle React re-renders / node replacement
// setInterval(() => {
//   attachListener();
// }, 200);


// function observeChat(){
//     const observer = new MutationObserver(() => {
//         const inputBox = document.querySelector<HTMLTextAreaElement>(
//             "textarea#prompt-textarea"
//         );
//         if(inputBox){
//             inputBox.addEventListener("input", () => {
//                 const message = inputBox.value;
//                 chrome.runtime.sendMessage({type: "USER_MESSAGE", text: message});
//             });
//             observer.disconnect();
//         }
//     });

//     observer.observe(document.body, {childList: true, subtree: true});
// }

// observeChat();