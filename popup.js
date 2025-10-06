//popup.js
const sendMessageToServiceWorker = async (tabObj) => {
  try {
    const response = await chrome.runtime.sendMessage({
      action: "start_clicked",
      tabObj: tabObj,
      message: "start"
    });

    console.log("Service Worker Response:", response);
  } catch (error) {
    // This is often an error if the service worker failed to respond,
    // or if there was a problem with the connection.
    console.error("Failed to send message or receive response:", error.message);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-button");

  startButton.onclick = async () => {
    const [activeTabObj] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    currentTabId = activeTabObj.id;

    console.log(activeTabObj);
    console.log(currentTabId);
    console.log("Start Button Clicked..");

    sendMessageToServiceWorker(activeTabObj);
  };
});
