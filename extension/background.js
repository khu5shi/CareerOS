// Background service worker — handles API sync
chrome.runtime.onInstalled.addListener(() => {
  console.log("CareerOS extension installed");
});

chrome.runtime.onMessage.addListener(async (msg, _sender, sendResponse) => {
  if (msg?.type === "CAREEROS_SAVE") {
    const { apiUrl, token } = await chrome.storage.local.get(["apiUrl", "token"]);
    if (!apiUrl || !token) {
      sendResponse({ ok: false, error: "Not configured. Set API URL and token in popup." });
      return true;
    }
    try {
      const res = await fetch(`${apiUrl}/api/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...msg.payload, status: "wishlist" }),
      });
      sendResponse({ ok: res.ok, status: res.status });
    } catch (e) {
      sendResponse({ ok: false, error: e.message });
    }
    return true;
  }
});
