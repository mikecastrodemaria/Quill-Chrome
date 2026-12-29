# ✒️ Quill for Chrome

The Quill chat in Chrome's **right-hand side panel** (and other Chromium browsers: Edge, Brave, Opera, Vivaldi), with the same providers as [Quill for Thunderbird](https://github.com/mikecastrodemaria/Quill) and the ability to **talk with the current page**.

Full specification: [SPECIFICATION.md](SPECIFICATION.md). Firefox version: [Quill-Firefox](https://github.com/mikecastrodemaria/Quill-Firefox).

![Quill summarizing the current page in the side panel](screenshots/1-summarize.png)

| | |
|---|---|
| ![Tick several tabs, or a whole tab group, in the Pages list](screenshots/2-pages.png) | ![Summarize compares the ticked pages](screenshots/3-compare.png) |
| ![Ask a vision model about a screenshot](screenshots/4-screenshot.png) | ![Slash commands and custom prompts](screenshots/5-commands.png) |
| ![Local conversation history](screenshots/6-history.png) | ![Custom provider and custom prompts in the options](screenshots/7-options.png) |

## Features

**Chat**

- Side panel opened from the Quill icon or `Alt+Q`
- Multi-turn chat, Markdown rendering, Copy button, Markdown export
- Optional local conversation history with search, off by default
- Providers: **Anthropic (Claude)**, **OpenAI**, **OVHcloud AI Endpoints**, **Ollama** (local), plus any **custom OpenAI-compatible endpoint** (OpenRouter, Mistral, Groq, LM Studio, vLLM...), switchable from the panel header
- **Several models in the menu**: in the options, tick the models you want for each provider; the menu at the top of Quill then switches provider and model in one click, without leaving the conversation
- **Agent mode** (off by default, turned on in the options): the model works by itself, step by step. It reads, searches and scrolls your tabs, and can click, fill a text field, choose in a list, load an address or open a tab. Every action is shown first, with the element outlined in the page, and waits for Allow or Refuse; "Always on this site" stops the questions for one site. Password and payment fields are never filled. Its reach: the current tab, the tabs ticked in Pages and the tabs of the "Quill" tab group it opens. A Stop button ends a run, which is cut after 20 rounds. Needs a model that supports tools
- Interface in English and French

**Work with the page**

- "Current page" card (favicon, title, URL) following the active tab
- **Page** toggle: attaches the page title, URL and text to your message (once per page), and shows its estimated size in tokens before you send
- Page text is cleaned first: menus, footers, sidebars, cookie banners and hidden elements are left out; headings and lists are kept as light Markdown
- Quick actions: Summarize, Key points, Translate, Explain selection
- **Screenshot** button: attaches the visible part of the page, or an area you drag over it, for vision-capable models (Claude, GPT-4o, Ollama vision models...)
- **Images** button: sends the main images of the page (up to 4, resized to 1024 px) to a vision-capable model, with the page text when "Page" is on

**Work with several pages**

- **Pages** button: tick up to 10 tabs of the window and ask one question about all of them. Each page is read only when ticked and sent in its own block; the token estimate adds them up, and beyond three pages the text budget is shared
- When the current tab belongs to a **tab group**, one button ticks the whole group
- With several pages ticked, **Summarize** and **Key points** compare them. Translate, Images and the right-click menu keep acting on the current page
- The selection is cleared with each new conversation

**Your own prompts**

- Each prompt is a button and a `/command` (type `/` in the message box), with `{{selection}}` and `{{input}}` variables
- A prompt can **attach the page** (or the pages ticked in Pages), **attach the page images**, and **show in the right-click menu**
- **Export** and **Import** in the options: move your prompts between Chrome and Firefox, or keep a copy. Importing adds to your prompts and replaces none

**Right-click menu**

- "Quill: summarize this page", "explain / translate the selection", "describe this image"
- Your own prompts, when you chose to show them there: on a picture they run on that picture, on selected text they fill `{{selection}}`, elsewhere they run on the page

**Options page**

- API keys, endpoint URLs, live model lists, connection test, language, answer and page size limits, custom prompts, history on/off and clearing
- **Settings file**: export and import the options to move to another browser or computer. API keys are left out unless you tick the box, because they are written in plain text

## Install

From the Chrome Web Store: [Quill - AI side panel](https://chromewebstore.google.com/detail/quill-ai-side-panel/gdnfbadfaeddklamgdckpomkbgikcekj).

## Install from source / test (developer mode)

1. Clone the repository:
   ```powershell
   git clone https://github.com/mikecastrodemaria/Quill-Chrome.git
   ```
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the repository root (the folder that contains `manifest.json`).
5. Pin the Quill icon (puzzle icon → pin).
6. Right click the Quill icon → **Options**, enable a provider and enter its API key, then **Test connection**.
7. Click the Quill icon (or press `Alt+Q`): the side panel opens on the right.

After editing the code, click the ↻ **reload** button on the Quill card in `chrome://extensions`, then close and reopen the panel.

### Test checklist

| # | Test | Expected |
|---|---|---|
| 1 | Ask "Hello" | An answer appears; a follow-up question keeps the context |
| 2 | Open a Wikipedia article → **Summarize** | Chrome may ask for site access (**Allow**), then a summary of the article |
| 3 | Turn on **Page**, ask a question about the article | The answer uses the page content; the message shows a 📄 tag |
| 4 | Switch tabs | The context card follows the active tab |
| 5 | Select a paragraph → right click → **Quill: explain the selection** | The panel opens and explains the text |
| 6 | Open `chrome://settings` | "This page can't be read", chat still works |
| 7 | Change the provider in the header | The next answer comes from that provider |
| 8 | Enter a wrong API key and ask something | Clear error message, the question stays in the input |
| 9 | Open three articles, click **Pages**, tick them, **Done**, then **Summarize** | The button reads "3 pages", the message shows a "3 pages" tag and the answer compares the articles |
| 10 | Put two tabs in a tab group, open **Pages** from one of them | A "This tab's group (2 pages)" button ticks both |
| 11 | Click **New chat** | The Pages selection is cleared |
| 12 | Click the camera button, drag over an area, send a question (vision model) | The answer describes the captured area |
| 13 | Right click a picture → **Quill: describe this image** (vision model) | The panel opens and describes that picture |
| 14 | In the options, add a prompt with "Show in the right-click menu", then type `/` in the message box | The prompt is listed as a command, shown as a button and present in the right-click menu |
| 16 | In the options, tick two more models for a provider, then open the menu at the top of Quill | The menu lists the three models; picking one changes the model used by the next answer |
| 17 | In the options, tick "Show the Agent switch", turn Agent on in the side panel and ask "what is on this page?" | The answer shows its steps ("Read the page"); nothing is clicked |
| 18 | With Agent on, ask it to click a button of the page | The button is outlined in the page and a question offers Allow / Always on this site / Refuse; nothing happens before you answer |
| 19 | Ask the agent to open an address | After Allow, the tab opens in a tab group named "Quill" |
| 15 | Turn on the history in the options, chat, reopen the panel, click the clock | Past conversations are listed and searchable; screenshots and images are not kept |

**Debugging:** right click inside the panel → **Inspect** opens its DevTools (Console + Network). The service worker has its own **Inspect views: service worker** link on the extension card.

### Ollama

Ollama needs no API key, but it rejects requests from extensions by default. When that happens, Quill shows the steps for your system, both in the panel and with **Test connection** in the options. On Windows:

1. Run this in PowerShell (it covers Chrome and Firefox, and replaces any value `OLLAMA_ORIGINS` already has):

   ```powershell
   setx OLLAMA_ORIGINS "chrome-extension://*,moz-extension://*"
   ```

2. Right click the Ollama icon near the clock, choose **Quit Ollama**, then start it again from the Start menu.
3. Try again in Quill.

## Page access

A page is read only when you turn on **Page**, run an action or tick it in **Pages**; tabs you did not tick are never read, and nothing is read in the background. On first use Chrome may ask for permission to read sites: it is optional and can be revoked in `chrome://extensions`. Internal pages (`chrome://…`) and the Chrome Web Store can never be read.

Data only travels between your browser and the provider you chose: no Quill server, no telemetry.

## Structure

```
Quill-Chrome/
├── manifest.json        Manifest V3
├── background.js        Service worker: icon → panel, context menus (built-in and custom prompts)
├── styles.css           shared styles
├── core/
│   ├── API.js           ⇐ copy of plugin/html/API.js from Quill
│   ├── providers.js     provider list, including the custom OpenAI-compatible endpoint
│   ├── compat.js        exposes `browser` on top of `chrome` for the shared core
│   ├── page.js          reads and cleans the text of a tab
│   ├── agent.js         agent mode: tools, actions in the page, the run loop
│   ├── tabs.js          several pages: window tabs, tab group, shared text budget
│   ├── capture.js       screenshot of the visible page, cropping
│   ├── images.js        main images of a page, resized for vision models
│   ├── store.js         custom prompts and conversation history (local storage)
│   ├── markdown.js      safe Markdown renderer
│   ├── help.js          step by step help shown under some errors
│   ├── backup.js        settings file: export, checked import
│   └── i18n.js          FR / EN strings
├── sidepanel/           side panel
├── options/             options page
├── images/              extension icons
├── _locales/            extension name and description
├── screenshots/         listing screenshots (not packaged)
└── store/               Chrome Web Store artwork and the scripts that draw it (not packaged)
```

`core/API.js` comes from [Quill for Thunderbird](https://github.com/mikecastrodemaria/Quill). `core/API.js`, `providers.js`, `agent.js`, `tabs.js`, `capture.js`, `images.js`, `store.js`, `help.js` and `backup.js` are **identical** in Quill-Firefox, and the Firefox sidebar is the side panel with `chrome.` replaced by `browser.`: any change there must be applied to both repositories.

## Package

```powershell
New-Item -ItemType Directory -Force dist | Out-Null; tar.exe -a -cf "dist/quill-chrome-$((Get-Content manifest.json | ConvertFrom-Json).version).zip" manifest.json background.js styles.css core sidepanel options images _locales
```

Produces `dist/quill-chrome-<version>.zip` with `manifest.json` at the root. Use `tar.exe` rather than `Compress-Archive`: Windows PowerShell 5.1 writes backslashes in zip paths, which the Chrome Web Store rejects.

## Publish on the Chrome Web Store

Listing texts, privacy-practices answers and permission justifications: [STORE_LISTING.md](STORE_LISTING.md). Privacy policy: [PRIVACY.md](PRIVACY.md).

## License

GPL-3.0, Supersonique Studio SARL.
