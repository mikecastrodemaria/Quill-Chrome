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
Quill lets you ask questions about the page you are reading, from Chrome's side panel. Summarize an article, pull out the key points or ask a follow-up question without switching tabs.

WORK WITH THE PAGE
• Turn on "Page" to include the current page in your question. Menus, footers and cookie banners are left out, and you see the estimated size before sending.
• "Pages" lets you tick several open tabs and ask one question about all of them. One click selects the whole tab group, and "Summarize" then compares the pages.
• One-click actions: summarize, key points, translate, explain the selection.
• Right-click selected text to explain or translate it.
• Attach a screenshot of the page, or of one area, when your model can read images.
• "Images" sends the main pictures of the page to your model for a description. Right-click any picture to describe just that one.

MAKE IT YOURS
• Write your own prompts: each one becomes a button and a /command in the message box. A prompt can also receive the page images and appear in the right-click menu.
• Optional history, off by default: reopen, search and delete past conversations.
• Export any conversation to Markdown.
• Keep several models at hand: tick them in the options and switch from the menu at the top.
• Agent mode, off by default: let the model read your tabs by itself and click, type or open pages for you. Every action is shown first and waits for your approval; password and payment fields are never filled.

YOU CHOOSE THE AI PROVIDER
• Quill works with your own API key, or with a model running on your computer. The options page lists the supported services and accepts a custom endpoint.
• There is no Quill account and no Quill server. When you include a page, a selection, a screenshot or page images in a request, Quill sends that content to the provider you configured, and nowhere else.
• API keys, prompts and history stay in your browser. Screenshots and page images are never written to the history.

Interface in English and French.
```

**Description (French)** — select "French – fr" in the language menu, then paste:

```
Quill vous permet de poser des questions sur la page que vous lisez, depuis le panneau latéral de Chrome. Résumez un article, extrayez les points clés ou posez une question de suivi sans changer d'onglet.

TRAVAILLEZ AVEC LA PAGE
• Activez « Page » pour joindre la page courante à votre question. Menus, pieds de page et bandeaux cookies sont écartés, et vous voyez la taille estimée avant l'envoi.
• « Pages » permet de cocher plusieurs onglets ouverts et de poser une seule question sur l'ensemble. Un clic sélectionne tout le groupe d'onglets, et « Résumer » compare alors les pages.
• Actions en un clic : résumer, points clés, traduire, expliquer la sélection.
• Clic droit sur un texte sélectionné pour l'expliquer ou le traduire.
• Joignez une capture de la page, ou d'une seule zone, si votre modèle sait lire les images.
• « Images » envoie les principales images de la page à votre modèle pour les décrire. Clic droit sur une image pour ne décrire que celle-là.

ADAPTEZ-LE À VOTRE USAGE
• Écrivez vos propres prompts : chacun devient un bouton et une /commande dans la zone de saisie. Un prompt peut aussi recevoir les images de la page et apparaître dans le menu du clic droit.
• Historique optionnel, désactivé par défaut : rouvrez, recherchez et supprimez vos conversations.
• Exportez n'importe quelle conversation en Markdown.
• Gardez plusieurs modèles sous la main : cochez-les dans les options et basculez depuis le menu du haut.
• Mode agent, désactivé par défaut : laissez le modèle lire vos onglets par lui-même et cliquer, saisir ou ouvrir des pages à votre place. Chaque action vous est montrée avant et attend votre accord ; les champs de mot de passe et de paiement ne sont jamais remplis.

VOUS CHOISISSEZ LE FOURNISSEUR D'IA
• Quill fonctionne avec votre propre clé API, ou avec un modèle qui tourne sur votre ordinateur. La page d'options liste les services pris en charge et accepte un endpoint personnalisé.
• Il n'y a ni compte Quill ni serveur Quill. Quand vous joignez une page, une sélection, une capture ou des images de la page à une requête, Quill envoie ce contenu au fournisseur que vous avez configuré, et nulle part ailleurs.
• Clés API, prompts et historique restent dans votre navigateur. Les captures d'écran et les images de page ne sont jamais écrites dans l'historique.

Interface en français et en anglais.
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
| `tabs` | Shows the title, URL and favicon of the active tab in the panel and updates them when the user switches tabs. Also lists the tabs of the current window when the user opens the "Pages" list to choose which ones to include in a question. |
| `activeTab` | Reads the current page, or captures its visible area when the user clicks the screenshot button, only after a user action. |
| `scripting` | Injects a read-only text-extraction function into the active page when the user asks a question about it. It does not modify the page. In agent mode, which the user turns on in the options, it also runs the action the user approved in the page (a click, a text entry, a choice in a list) and outlines the element concerned while the user decides; the outline is removed afterwards. |
| `tabGroups` | Names and colours the "Quill" tab group in which agent mode gathers the tabs it opens, so the user sees at a glance where it works. No other group is read or changed. |
| `contextMenus` | Adds "Quill: summarize this page", "explain / translate the selection", "describe this image" and the custom prompts the user chose to show to the right-click menu. |
| Host permissions (`api.anthropic.com`, `api.openai.com`, `*.ai.cloud.ovh.net`, `localhost`, `127.0.0.1`) | Sends the user's chat requests to the AI provider they chose (Anthropic, OpenAI, OVHcloud AI Endpoints) or to their local Ollama server. |
| Optional host permission `<all_urls>` | Declared as optional and never granted at install. Requested in full only when the user first asks about a page, ticks several tabs in the "Pages" list or attaches a screenshot, so the pages they chose can be read; and for a single host when the user enters the URL of their own OpenAI-compatible endpoint. The user can refuse or revoke it at any time. |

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

Optional checks: the camera button next to the message box attaches a screenshot of the visible page (needs a vision-capable model to be answered). The "Images" button sends the main pictures of the page to the model. The "Pages" button lists the tabs of the window: tick two or three, close the list and click "Summarize" to get a comparison. Typing "/" in the message box lists the commands. The clock button opens the history, which is off until the user turns it on. Agent mode is off by default: in the options, tick "Show the Agent switch", then turn "Agent" on above the message box. Ask "add this product to the cart" on a shop page: the model lists the page elements, then a question in the side panel names the button, which is outlined in the page, and nothing is clicked until "Allow" is chosen. It needs a model that supports tool calls.
```

## 5. Release notes (0.4.3)

```
0.4.3: when Ollama blocks browser extensions or asks you to sign in, Quill now says so and shows what to do, step by step, with the command to copy. "Test connection" detects the block too. Your own prompts can now be exported to a file and imported again, in Chrome or Firefox. So can your settings, with your API keys only if you ask for them.
```

French:

```
0.4.3 : quand Ollama bloque les extensions ou demande une connexion, Quill le dit et montre quoi faire, étape par étape, avec la commande à copier. « Tester la connexion » détecte aussi ce blocage. Vos prompts personnalisés peuvent être exportés dans un fichier puis importés, dans Chrome ou Firefox. Vos réglages aussi, avec vos clés API uniquement si vous le demandez.
```

Earlier versions, one line each:

- 0.4.2: agent mode, off by default: the model reads your tabs, clicks, types and opens pages, each action waiting for your approval.
- 0.3.4: several models per provider in the menu at the top, to switch model in one click.
- 0.3.2: "Pages" button to ask one question about several open tabs at once (up to 10, each read only when you tick it), with one click to select the tab group of the current page.
- 0.2.4: your own prompts can receive the page images and appear in the right-click menu.
- 0.2.3: "Images" button and right-click entry to describe the pictures of a page.
- 0.2.x: custom OpenAI-compatible endpoint, your own prompts as buttons and /commands, optional local history with search and Markdown export, page screenshots for vision models, cleaner page text with a token estimate.

Previous (0.1.1): first release, AI chat in the side panel with 4 providers, current-page context, quick actions and context menu.

## 6. Images

| Asset | Size | Required | Status |
|---|---|---|---|
| Store icon | 128×128 PNG (96×96 artwork + transparent padding) | yes | ✅ `store/store-icon-128.png` (redrawn by `store/draw_icon.py`) |
| Screenshots | 1280×800 or 640×400, 1 to 5 | at least 1 | ✅ upload the first five of `screenshots/`: `1-summarize.png`, `2-pages.png`, `3-compare.png`, `4-screenshot.png`, `5-commands.png`. `6-history.png` and `7-options.png` are kept for the README (1280×800, 0.3 interface) |
| Small promo tile | 440×280 | yes | ✅ `store/promo-tile-440x280.png` (`store/draw_tile.py`) |
| Marquee promo tile | 1400×560 | no | ✅ `store/marquee-1400x560.png` (`store/draw_marquee.py`) |

## 7. After submission

- Review usually takes from a few hours to a few days; the broad optional host permission and `scripting` can make it longer.
- Status and rejection reasons appear in the dashboard and by email.
- For an update: bump `version`, rebuild the zip, **Package → Upload new package**, then **Submit for review**.
