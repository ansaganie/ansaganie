# Personal Website & Live CV

Canonical vocabulary for the personal website and live CV project.

## Language

**Live CV**:
A web-based curriculum vitae designed for both online viewing and ATS-compliant document parsing, offered alongside a downloadable **PDF CV** in every **Locale**.
_Avoid_: Web resume, online portfolio

**PDF CV**:
A prebuilt, ATS-compliant A4 PDF document, one per **Locale**, containing the same content as the **CV Page**, formatted for immediate download and job application submissions.
_Avoid_: Resume download, printout, paper copy, CV attachment

**Intro Page**:
The illustrated first page at `/`: a scroll from Semey over the steppe to Almaty and Astana, then down through the layers of a software system. It names the candidate and links to the other two pages.
_Avoid_: Home page, landing page, splash screen

**Contact Footer**:
The closing section of the **Intro Page**, with the ways to reach the candidate: email, LinkedIn, GitHub and Telegram.
_Avoid_: Site footer (the links and copyright strip under the other two pages), contact page

**Snowfall**:
The falling snow shown on every page on winter days, from 1 December to the end of February by Astana's date, and never in the **PDF CV**.
_Avoid_: Particles, holiday effect, weather (it follows the calendar, not a forecast)

**Summary Page**:
The readable overview at `/summary`: professional identity, featured **Projects**, **Highlights** and tech stack.
_Avoid_: Overview Page (its former name), portfolio page

**CV Page**:
The chronological career record detailing past roles, achievements, education, industry certifications and honors at `/cv`.
_Avoid_: Timeline page, career history, work history page

**Highlight**:
A short card on the **Summary Page** that names an area of work and its plain outcome, without time or speed-up figures.
_Avoid_: Metric, impact metric, KPI, key outcome

**Project**:
A named piece of work (enterprise, commercial or open source) shown on the **Summary Page** with the candidate's role, client and stack.
_Avoid_: Case study (reserved for a future long-form write-up), mission-critical system

**Public Name**:
The descriptive, reworded name a client **Project** carries on the site, in the **PDF CV** and on LinkedIn, in place of the client's own name for it.
_Avoid_: Fake name, code name, brand name

**Availability**:
The line saying the candidate is open to remote roles, with their time zone and the time zones whose full working day they can cover, shown only in the **PDF CV**.
_Avoid_: Status, open-to-work badge

**Credential Link**:
The URL that lets a reader check a certification for themselves, taken from the matching LinkedIn certification entry.
_Avoid_: Verify link (when it only points at the issuer's homepage)

**Profile README**:
The repository's root `README.md` displayed publicly on the user's GitHub profile (`github.com/ansaganie`), a short overview whose facts match the **CV Page** and which leaves work history to it.

**LinkedIn Banner**:
The wide background image behind the photo on the owner's LinkedIn profile, showing Astana with the owner's main stack and site address.
_Avoid_: Wallpaper, cover, header image

**Locale**:
A supported language variant (`en`, `ru`, `kk`) that determines the UI copy and localized resume content under explicit path routes (`/`, `/ru`, `/kk`). `en` is the priority locale; `ru` and `kk` are kept in sync with it.
