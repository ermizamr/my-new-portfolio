# Figma ↔ Code integration

This doc is the single source of truth for design handoff. Use it so the AI can implement your Figma design accurately.

---

## 1. How to share Figma with the AI

Pick one (or combine):

| Method | When to use |
|--------|-------------|
| **Figma link** | Paste the file or frame link (e.g. `https://www.figma.com/design/...?node-id=...`). The AI can’t open Figma directly; add a short note like “Hero section” or “Desktop – Home”. |
| **Screenshot** | Attach a screenshot of a frame or component. Say which section it is (Hero, About, Projects, Contact). |
| **Section name** | “Implement the Hero from Figma” or “Match the Contact section to my Figma”. The AI will use the tokens and component map below. |

**Tip:** In Figma, right‑click a frame → **Copy link to selection** to get a direct link to that section.

---

## 2. Section → component map

Keep this in sync with your Figma page/frame names so we use the same language.

| Figma (frame/section) | Code location |
|------------------------|---------------|
| Hero / Home hero       | `src/components/Hero.tsx` → used in `src/app/page.tsx` |
| About                 | `src/components/About.tsx` |
| Projects / Work       | `src/components/Projects.tsx` (+ `ProjectCard.tsx` if needed) |
| Contact               | `src/components/Contact.tsx` |
| Header / Nav          | `src/components/Header.tsx` |
| Footer                | `src/components/Footer.tsx` |

When you add a new section in Figma, add a row here and we’ll add the matching component.

---

## 3. Design tokens (sync from Figma)

Copy values from Figma (Inspect / Dev Mode or variables) into this repo in **one** of these places:

- **Option A:** Paste below and the AI will mirror them into `src/app/globals.css` and `tailwind.config.ts`.
- **Option B:** Edit `src/app/globals.css` and `tailwind.config.ts` yourself; keep this section as a quick reference.

### Colors (replace with your Figma palette)

```
Primary:    #______
Secondary:  #______
Background: #______
Surface:    #______
Text:       #______
Text muted: #______
Accent:     #______
```

### Typography (Figma font names → CSS)

```
Heading 1:  font-family: ______ , size: __px, weight: ______
Heading 2:  font-family: ______ , size: __px, weight: ______
Body:       font-family: ______ , size: __px, weight: ______
Small:      font-family: ______ , size: __px, weight: ______
```

### Spacing (e.g. section padding, gaps)

```
Section padding (mobile):  __px
Section padding (desktop): __px
Content max-width:         __px
Gap between sections:     __px
```

---

## 4. Assets from Figma

- Export images/icons from Figma (e.g. **Export** in the right panel).
- Put them in **`public/`** (e.g. `public/avatar.png`, `public/logo.svg`).
- Reference in code as `/avatar.png`, `/logo.svg`.

---

## 5. Optional: Figma API (auto‑sync tokens)

For a more automated sync (e.g. pull variables or styles from Figma):

1. Get a **Figma access token**: Figma → Settings → Account → Personal access tokens.
2. Add it as **`FIGMA_ACCESS_TOKEN`** in **Vercel → Project → Environment Variables** (and locally in `.env.local`). Never commit the token.
3. We can add a small script (e.g. `scripts/sync-figma-tokens.mjs`) that reads your Figma file and updates `globals.css` or a `tokens.json` the app uses.

If you want this, say “set up Figma API token sync” and share your Figma file ID (from the file URL).

---

## Quick checklist for each new section

1. Design the section in Figma (and name the frame clearly).
2. Add or update the **Section → component** row above.
3. If you added new colors/fonts, update **Design tokens** (or paste them in chat).
4. Tell the AI: “Implement [Section name] from Figma” and add link or screenshot.

That keeps the integration between Figma and the codebase seamless.
