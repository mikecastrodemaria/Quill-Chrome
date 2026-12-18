# Store listing — Chrome Web Store

Texts and answers for submitting Quill-Chrome on the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole). Firefox version: [Quill-Firefox/STORE_LISTING.md](https://github.com/mikecastrodemaria/Quill-Firefox/blob/main/STORE_LISTING.md).

## 0. Before the first submission

- Register a developer account (one-time US$5 fee) and verify the contact email.
- Build the zip (see README → *Package*). Each upload must have a higher `version` in `manifest.json`.
- ⚠️ Prepare the images listed in section 6 — the store icon, at least one screenshot and the small promo tile are **required**.

## 1. Store listing tab

**Name** — comes from the manifest (`_locales/*/messages.json` → `extensionName`).

**Summary** — comes from the manifest (`extensionDescription`, max 132 characters).

**Description** — typed by hand in the dashboard: it does not come from the package

```
Quill brings an AI assistant to Chrome's side panel, next to the page you are reading. You bring your own API key, and nothing goes through a Quill server.

CHAT WITH THE PROVIDER YOU CHOOSE
• Anthropic (Claude), OpenAI, OVHcloud AI Endpoints (EU hosting, free anonymous tier) or Ollama (100% local).
• Any OpenAI-compatible endpoint: OpenRouter, Mistral, Groq, DeepSeek, LM Studio, vLLM... Enter its URL and Quill asks for access to that host only.

TALK WITH THE PAGE
• Turn on "Page" to ask questions about the current page. Menus, footers, sidebars and cookie banners are left out, and you see the estimated size in tokens before sending.
• One-click actions: Summarize, Key points, Translate, Explain selection.
• Right-click menu: summarize the page, explain or translate the selected text.
• Screenshot button: attach what you see, or just one area of it, for vision-capable models.

MAKE IT YOURS
• Write your own prompts: each one becomes a button and a /command in the message box.
• Optional history, off by default: reopen, search and delete past conversations.
• Export any conversation to Markdown.

PRIVATE BY DESIGN
• Requests go directly from your browser to the provider you chose: no Quill server, no account, no tracking.
• API keys, prompts and history stay in your browser. Screenshots are never written to the history.
• Pages are read or captured only when you ask.

Also works in Edge, Brave, Opera and Vivaldi. Interface in English and French. Sister project of Quill for Thunderbird and Quill for Firefox.
```

**Description (French)** — select "French – fr" in the language menu, then paste:

```
Quill installe un assistant IA dans le panneau latéral de Chrome, à côté de la page que vous lisez. Vous utilisez votre propre clé API, et rien ne passe par un serveur Quill.

DISCUTEZ AVEC LE FOURNISSEUR DE VOTRE CHOIX
• Anthropic (Claude), OpenAI, OVHcloud AI Endpoints (hébergement en Europe, offre anonyme gratuite) ou Ollama (100 % local).
• Tout endpoint compatible OpenAI : OpenRouter, Mistral, Groq, DeepSeek, LM Studio, vLLM... Saisissez son URL, Quill demande l'accès à cet hôte uniquement.

INTERROGEZ LA PAGE
• Activez « Page » pour poser des questions sur la page courante. Menus, pieds de page, barres latérales et bandeaux cookies sont écartés, et vous voyez la taille estimée en tokens avant l'envoi.
• Actions en un clic : Résumer, Points clés, Traduire, Expliquer la sélection.
• Menu du clic droit : résumer la page, expliquer ou traduire le texte sélectionné.
• Bouton capture d'écran : joignez ce que vous voyez, ou une seule zone, pour les modèles capables de lire les images.

ADAPTEZ-LE À VOTRE USAGE
• Écrivez vos propres prompts : chacun devient un bouton et une /commande dans la zone de saisie.
• Historique optionnel, désactivé par défaut : rouvrez, recherchez et supprimez vos conversations.
• Exportez n'importe quelle conversation en Markdown.

CONFIDENTIEL PAR CONCEPTION
• Les requêtes partent directement de votre navigateur vers le fournisseur choisi : pas de serveur Quill, pas de compte, pas de pistage.
• Clés API, prompts et historique restent dans votre navigateur. Les captures d'écran ne sont jamais écrites dans l'historique.
• Les pages ne sont lues ou capturées que lorsque vous le demandez.

Fonctionne aussi dans Edge, Brave, Opera et Vivaldi. Interface en français et en anglais. Projet frère de Quill pour Thunderbird et de Quill pour Firefox.
```

| Field | Value |
|---|---|
| Category | **Productivity** (Tools) |
| Language | English (French is also provided via `_locales/fr`) |
| Homepage URL | `https://github.com/mikecastrodemaria/Quill-Chrome` |
| Support URL | `https://github.com/mikecastrodemaria/Quill-Chrome/issues` |

## 2. Privacy practices tab

**Single purpose**

```
Quill is an AI chat assistant in the side panel that can answer questions about the page the user is currently reading (its text, or a screenshot the user attaches), using the AI provider the user configured.
```

**Permission justifications**

| Permission | Justification to paste |
|---|---|
| `sidePanel` | The whole user interface (chat) is displayed in Chrome's side panel. |
| `storage` | Stores the user's settings, API keys, custom prompts and conversation history locally. History is opt-in and can be deleted in the settings. |
| `tabs` | Shows the title, URL and favicon of the active tab in the panel and updates them when the user switches tabs. |
| `activeTab` | Reads the current page, or captures its visible area when the user clicks the screenshot button, only after a user action. |
| `scripting` | Injects a read-only text-extraction function into the active page when the user asks a question about it. It does not modify the page. |
| `contextMenus` | Adds "Quill: summarize this page" and "explain / translate the selection" to the right-click menu. |
| Host permissions (`api.anthropic.com`, `api.openai.com`, `*.ai.cloud.ovh.net`, `localhost`, `127.0.0.1`) | Sends the user's chat requests to the AI provider they chose (Anthropic, OpenAI, OVHcloud AI Endpoints) or to their local Ollama server. |
| Optional host permission `<all_urls>` | Declared as optional and never granted at install. Requested in full only when the user first asks about a page or attaches a screenshot, so the page can be read; and for a single host when the user enters the URL of their own OpenAI-compatible endpoint. The user can refuse or revoke it at any time. |

**Remote code**

```
No, I am not using remote code.
```

(All JavaScript is in the package; the extension only exchanges JSON with the AI APIs.)

**Data usage** — check:

- ☑ **Authentication information** — the user's API keys, stored locally and sent only to the matching provider
- ☑ **Website content** — page text, or a screenshot the user explicitly attaches, sent to the chosen provider when the user turns on "Page", runs an action or sends the screenshot
- ☑ **Web history** — the URL and title of the page in that same request

Leave everything else unchecked. Then certify the three statements:

- ☑ I do not sell or transfer user data to third parties, outside of the approved use cases
- ☑ I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- ☑ I do not use or transfer user data to determine creditworthiness or for lending purposes

(Sending data to the AI provider the user selected is the extension's core function, which is an approved use.)

**Privacy policy URL**

```
https://github.com/mikecastrodemaria/Quill-Chrome/blob/main/PRIVACY.md
```

## 3. Distribution tab

| Field | Value |
|---|---|
| Payments | Free of charge |
| Visibility | **Public** (or **Unlisted** for a first test round: installable via link only) |
| Regions | All regions |

## 4. Test instructions (for the reviewer)

```
No account is needed. Open the extension options, enable "OVHcloud AI Endpoints" (works without an API key, anonymous rate-limited tier) and set it as the active provider. Click the Quill toolbar icon to open the side panel, open any article and click "Summarize".

Optional checks: the camera button next to the message box attaches a screenshot of the visible page (needs a vision-capable model to be answered). Typing "/" in the message box lists the commands. The clock button opens the history, which is off until the user turns it on.
```

## 5. Release notes (0.2.1)

```
0.2.1: custom OpenAI-compatible endpoint (OpenRouter, Mistral, Groq, LM Studio...), your own prompts as buttons and /commands, optional local history with search and Markdown export, page screenshots for vision models, cleaner page text with a token estimate.
```

Previous (0.1.1): first release, AI chat in the side panel with 4 providers, current-page context, quick actions and context menu.

## 6. Images

| Asset | Size | Required | Status |
|---|---|---|---|
| Store icon | 128×128 PNG (96×96 artwork + transparent padding) | yes | ✅ `store/store-icon-128.png` (redrawn by `store/draw_icon.py`) |
| Screenshots | 1280×800 or 640×400, 1 to 5 | at least 1 | ⚠️ `screenshots/1-summarize.png`, `2-explain-selection.png`, `3-options.png` show the 0.1 interface: retake them for 0.2 (new header buttons, screenshot button, custom prompts, history) |
| Small promo tile | 440×280 | yes | ✅ `store/promo-tile-440x280.png` (`store/draw_tile.py`) |
| Marquee promo tile | 1400×560 | no | ✅ `store/marquee-1400x560.png` (`store/draw_marquee.py`) |

## 7. After submission

- Review usually takes from a few hours to a few days; the broad optional host permission and `scripting` can make it longer.
- Status and rejection reasons appear in the dashboard and by email.
- For an update: bump `version`, rebuild the zip, **Package → Upload new package**, then **Submit for review**.
