// Quill Chrome - service worker.
// Stateless on purpose: MV3 can stop it at any time, so requests for the
// side panel go through chrome.storage.session.

const MENUS = [
    { id: "quill-summarize", contexts: ["page"], title: "menuSummarize" },
    { id: "quill-explain", contexts: ["selection"], title: "menuExplain" },
    { id: "quill-translate", contexts: ["selection"], title: "menuTranslate" },
    { id: "quill-image", contexts: ["image"], title: "menuImage" }
];

const PROMPT_PREFIX = "quill-prompt-";

// Custom prompts the user ticked "Show in the right-click menu" for. Where each one
// shows follows what it needs: selected text, a picture, or just the page.
const promptMenus = async () => {
    const { customPrompts } = await chrome.storage.local.get(["customPrompts"]);
    return (Array.isArray(customPrompts) ? customPrompts : [])
        .filter(p => p && p.inMenu && p.trigger && String(p.prompt || "").trim())
        .map(p => ({
            id: PROMPT_PREFIX + p.id,
            title: `Quill: ${p.label || `/${p.trigger}`}`,
            contexts: /\{\{\s*selection\s*\}\}/i.test(p.prompt) ? ["selection"] : p.useImages ? ["page", "image"] : ["page"]
        }));
};

// One rebuild at a time: two overlapping ones would create the same ids twice.
let building = Promise.resolve();
const buildMenus = () => {
    building = building.then(async () => {
        await chrome.contextMenus.removeAll();
        for (const m of MENUS) {
            chrome.contextMenus.create({ id: m.id, contexts: m.contexts, title: chrome.i18n.getMessage(m.title) });
        }
        for (const m of await promptMenus()) chrome.contextMenus.create(m);
    }).catch(console.error);
    return building;
};

const setup = () => {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(console.error);
    buildMenus();
};

chrome.runtime.onInstalled.addListener(setup);
chrome.runtime.onStartup.addListener(setup);

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.customPrompts) buildMenus();
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    // sidePanel.open() must run synchronously inside the user gesture.
    if (tab?.windowId !== undefined) {
        chrome.sidePanel.open({ windowId: tab.windowId }).catch(console.error);
    }
    const id = String(info.menuItemId);
    const isPrompt = id.startsWith(PROMPT_PREFIX);
    chrome.storage.session.set({
        pendingRequest: {
            action: isPrompt ? "prompt" : id.replace("quill-", ""),
            promptId: isPrompt ? id.slice(PROMPT_PREFIX.length) : "",
            text: info.selectionText || "",
            src: info.srcUrl || "",
            tabId: tab?.id,
            ts: Date.now()
        }
    });
});
