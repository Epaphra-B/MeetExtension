console.log("Content Script Started.");

// Define selector groups for each app
const selectorsMap = {
  googleMeet: ['[aria-label="Microphone problem. Show more info"]', '[aria-label="Leave call"]', '[aria-label="Camera problem. Show more info"]'],
  // zoom: ['[aria-label="Meeting information"]', '[aria-label="End"]', '[aria-label="View"]'],
  zoom: ['meeting-app', 'meeting-app', 'meeting-app'],
  msTeams: ['.teamsSelector1', '[aria-label="teams-label2"]', '#teamsSelector3']
};

function allPresent(selectors) {
  return selectors.every(sel => document.querySelector(sel));
};

const sendMessageToServiceWorker = async () => {
  try {
    const response = await chrome.runtime.sendMessage({
      action: "buttonsFound"
    });

    console.log("Service Worker Response:", response);
  } catch (error) {
    console.error("Failed to send message or receive response:", error.message);
  }
};

function checkAppsSelectors() {
  for (const [app, selectors] of Object.entries(selectorsMap)) {
    if (allPresent(selectors)) {
      console.log(`All selectors for ${app} are present.`);
      observer.disconnect();

      sendMessageToServiceWorker();
      
      // Custom action for that app here
      // e.g. handleGoogleMeet(), handleZoom(), handleMSTeams()
      // Optionally break if only one app needs handling at a time
    }
  }
}

// Create and start the MutationObserver
const observer = new MutationObserver(() => {
  checkAppsSelectors();
});


observer.observe(document.body, { childList: true, subtree: true });

// Initial check on load

checkAppsSelectors();
