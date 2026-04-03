chrome.action.onClicked.addListener(() => {
  chrome.windows.create({
    url: "https://ccp.dev.gsa.macp.cloud/",
    type: "popup"
  });
});
