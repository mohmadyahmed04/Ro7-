# Noi, oggi e domani 🌹

> **"Ti sceglierei ancora."** — ولو عاد بي العمر، لاخترتكِ من جديد.

An intimate, cinematic, interactive digital love letter and birthday experience crafted for her 22nd birthday. Built with the artistic sensibilities of Italian romance, authentic personal memories, and modern frontend technology.

---

## 📽️ The Cinematic Narrative

1. **Scene 1: The Beginning (Il Principio)**
   - Dark cinematic screen (#171510) with subtle breathing ember.
   - Revealing: *“Ti sceglierei ancora.”* & *“ولو عاد بي العمر، لاخترتكِ من جديد.”*
   - Interactive minimal trigger: *“Per te, amore mio. / من أجلكِ، يا حبيبتي.”* starts the soft piano score and journey.

2. **Scene 2: Our Journey (Il Nostro Viaggio)**
   - Full-screen cinematic background featuring our hands holding inside the car (`/images/our-journey.jpg`).
   - Slow Ken Burns camera movement and 35mm analog film grain overlay.
   - Sequential Arabic text reveal:
     - *لم تكن الرحلة دائمًا سهلة…*
     - *ولكن في كل خطوة أخطوها، كنتِ بجانبي.*
     - *ولم يكن أجمل ما في الطريق هو الوصول…*
     - *بل أنكِ كنتِ معي.*
   - Climax quote: *“Le cose belle richiedono tempo.”* (الأشياء الجميلة تحتاج إلى وقت).

3. **Scene 3: My Favorite Person (La Mia Persona Preferita)**
   - Preserves original photo of us together inside a vintage Polaroid frame on warm ivory (`#F4EDE0`).
   - Handwritten Italian typography: *“La mia persona preferita.”*
   - Interactive 3D flip revealing the handwritten note:
     *“هذه ليست مجرد صورة، بل لحظة من العمر أتمنى أن يتكرر معناها طوال العمر.”*
   - Poetic reflection on why she remains the one chosen every single day.

4. **Scene 4: A Letter From My Heart (Una Lettera dal Mio Cuore)**
   - Interactive sealed vintage envelope with a 3D burgundy wax seal (`#722F37`).
   - Tap seal to animate the envelope opening and unfolding the full heartfelt letter on textured parchment.
   - Exact paragraph spacing and emotional Arabic typography.
   - Signed: *“Con tutto il mio cuore.”* (بكل ما في قلبي).

5. **Scene 5: Chapter 22 (Capitolo XXII)**
   - Rich dark burgundy background with floating golden sparks.
   - Large shimmering numerals **22** in muted gold (`#B69B76`).
   - Celebrating 22 years of her presence in this world with lifelong devotion.

6. **Scene 6: The Second Birthday & Special Invitation**
   - Playful suspenseful buildup: *“لأن اليوم اللي جيتي فيه الدنيا حاجة… واليوم اللي الدولة اعترفت بيكي فيه حاجة تانية…”*
   - Official luxury invitation pass: **UN APPUNTAMENTO SPECIALE**.
   - Date: Wednesday, December 2, 2026 (`02.12.2026`).
   - Dress code: *“كوني أنتِ، كما أحببتكِ دائمًا.”*
   - Interactive choices: *“أقبل الدعوة ♡”* and respectful details inspection *“محتاجة أعرف التفاصيل الأول”*.

7. **Scene 7: The Future (Il Nostro Futuro)**
   - Golden particle celebration upon acceptance.
   - Live real-time countdown to December 2, 2026 (Africa/Cairo timezone) displaying Days, Hours, Minutes, and Seconds.
   - Add to Calendar integration (generates `.ics` file for iPhone / Apple Calendar and direct Google Calendar link).
   - Closing dedication: *“Oggi, domani, sempre.”* — *“إلى زوجتي المستقبلية، بإذن الله.”*
   - Replay experience button to relive the story.

---

## ⚙️ Central Configuration (`src/config/siteConfig.js`)

All dates, times, locations, messages, photos, and music are managed from a single central configuration file:

```javascript
import { siteConfig } from './src/config/siteConfig.js';
```

---

## 🔒 Privacy & Search Engine Indexing

- **Robots Directive**: `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />` is configured in `index.html` to prevent search engines from indexing the site.
- **Social Sharing**: Open Graph preview images are omitted to protect personal photos.
- **Important Note**: If deployed to a public web hosting service (such as GitHub Pages or Vercel), anyone with the direct URL could theoretically view it. For complete privacy, consider password-protecting the deployment (e.g., Vercel password protection or HTTP Basic Authentication).

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build
```
