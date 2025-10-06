// service-worker.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "start_clicked" && request.message === "start") {
    const handleStart = async () => {
      const tab = request.tabObj;
      console.log(sender);
      
      console.log(`button clicked from id: ${tab.id}`);

      try {
        // recording setup logic here, e.g.:
        // await setupOffscreenDocument('offscreen.html');

        const existingContexts = await chrome.runtime.getContexts({});
        let recording = false;

        const offscreenDocument = existingContexts.find(
          (c) => c.contextType === "OFFSCREEN_DOCUMENT"
        );

        // If an offscreen document is not already open, create one.
        if (!offscreenDocument) {
          // Create an offscreen document.
          await chrome.offscreen.createDocument({
            url: "offscreen.html",
            reasons: ["USER_MEDIA"],
            justification: "Recording from chrome.tabCapture API",
          });
        } else {
          recording = offscreenDocument.documentUrl.endsWith("#recording");
        }

        if (recording) {
          chrome.runtime.sendMessage({
            type: "stop-recording",
            target: "offscreen",
          });
          // chrome.action.setIcon({ path: 'icons/not-recording.png' });
          return;
        }

        // Get a MediaStream for the active tab.
        const streamId = await chrome.tabCapture.getMediaStreamId({
          targetTabId: tab.id,
        });

        // --------------------------------------------------------------------------------------------------

        // Send the stream ID to the offscreen document to start recording.
        chrome.runtime.sendMessage({
          type: "start-recording",
          target: "offscreen",
          data: streamId,
        });

        // chrome.action.setIcon({ path: '/icons/recording.png' });

        sendResponse({ status: "Recording initiated." });
      } catch (error) {
        console.error("Recording failed in service worker:", error);
        sendResponse({ status: "Failed", error: error.message });
      }
    };

    handleStart();

    // IMPORTANT: Return true to indicate that sendResponse will be called asynchronously.
    
    return true;
  }
  if (request.action === "buttonsFound") {
    console.log("button found in bachground");
  }
});
