const $ = (id) => document.getElementById(id);

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function scrape() {
  const tab = await getActiveTab();
  if (!tab?.id) return null;
  try {
    return await chrome.tabs.sendMessage(tab.id, { type: "CAREEROS_SCRAPE" });
  } catch {
    return null;
  }
}

let payload = null;
(async () => {
  payload = await scrape();
  const preview = $("preview");
  if (!payload || !payload.company) {
    preview.innerHTML = `<div class="role">No job detected</div><div class="meta">Open a job page on LinkedIn, Indeed, Naukri, Wellfound, or Internshala.</div>`;
    $("save").disabled = true;
    $("save").style.opacity = 0.5;
    return;
  }
  preview.innerHTML = `
    <div class="role">${payload.role || "Untitled role"}</div>
    <div class="meta">${payload.company || ""} · ${payload.location || ""}</div>
    <div class="meta">Source: ${payload.source}</div>
  `;

  const { apiUrl, token } = await chrome.storage.local.get(["apiUrl", "token"]);
  $("apiUrl").value = apiUrl ?? "";
  $("token").value = token ?? "";
})();

$("save").addEventListener("click", async () => {
  const status = $("status");
  status.className = "status";
  status.textContent = "Saving…";
  const res = await chrome.runtime.sendMessage({ type: "CAREEROS_SAVE", payload });
  if (res?.ok) {
    status.className = "status ok";
    status.textContent = "✓ Saved to CareerOS";
  } else {
    status.className = "status err";
    status.textContent = res?.error ?? "Failed to save";
  }
});

$("toggleSettings").addEventListener("click", () => {
  $("settings").classList.toggle("open");
});

$("saveSettings").addEventListener("click", async () => {
  await chrome.storage.local.set({
    apiUrl: $("apiUrl").value.trim().replace(/\/$/, ""),
    token: $("token").value.trim(),
  });
  $("status").className = "status ok";
  $("status").textContent = "Settings saved";
});
