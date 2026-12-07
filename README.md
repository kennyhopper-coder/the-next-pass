# Next Pass Design Community

A free bilingual design systems class founded by Kenny Hopper for learners in El Paso, Ciudad Juárez and beyond. Read the [English course](index.html) or [curso en español](es.html). Both editions include the exercises and final project. No sign-in is needed to study.

## Run and publish

Run `python3 -m http.server 8000` from this directory and open http://localhost:8000/. The site has no build step. For GitHub Pages, serve the root of the default branch. Enable Issues and keep the issue templates on the default branch so the participation links work.

## Participation reporting

Learners can optionally record a signup or completion using the site's bilingual GitHub issue forms. The forms disclose that answers and usernames are public. The course is freely available to people who prefer to stay uncounted. Record only a broad optional region.

Run `python3 scripts/report.py` for a JSON snapshot of all open and closed participation issues. An optional GH_TOKEN increases the GitHub API rate limit. To recompute from an archived GitHub API export, run `python3 scripts/report.py --issues issues.json`.

| Metric | Definition |
| --- | --- |
| Signups | Distinct GitHub account IDs that explicitly checked the signup box. |
| Completions | Distinct accounts that attest to finishing all lessons and the final project. Prior signup is optional. |
| Learners who shared a project | Distinct completers who also attest to sharing their completed project with another person. Sharing can be private. A public portfolio URL is optional. |
| Signup regions | Latest broad region selected by each recorded signup. Missing, declined and unrecognized entries count as unspecified. |

The report uses the most recently updated matching submission per account and form. Unchecking the consent or completion box on the latest record removes that account from the relevant count. If a submission is corrected, retain its title prefix and section headings. Pull requests and bot accounts are excluded. Report these as opt-in, self-reported totals. A completion-to-signup ratio would mix different populations. When publishing pilot outcomes, verify attendance and project sharing for that group separately.

## Reviewer recruitment

Seek three to five senior practitioners. Four possible outreach leads appear below. These are organizer research notes. They have not agreed to participate.

| Prospect | Specific review invitation |
| --- | --- |
| [Angel Lorenzo](https://2023.designmatters.io/mexico/es/line-up/angel-lorenzo/) | Review the Spanish edition for natural design-systems terminology and how the project translates to product-team practice. |
| [Carlos Damián](https://carlosdamian.com/ux-ui-designer-mexico) | Try the Spanish component exercise and flag the first instruction a beginning designer might struggle to follow. |
| [Alla Kholmatova](https://www.smashingmagazine.com/design-systems-book/) | Review how a learner moves from repeated interface decisions to a shared design language. |
| [Brad Frost](https://bradfrost.com/about/) | Check whether the final component can be reused in a second context without adding unnecessary variants. |

**English invitation**

Hi [first name], I grew up in El Paso and built Next Pass Design Community so people on either side of the border can try design systems in English or Spanish. Would you spend about 30 minutes on [one lesson] and its exercise? I'd love to know where a beginner might get stuck, which example you would change, and what a successful project should demonstrate. I can send the lesson in either language. After I revise it, I'll share what changed and ask how you'd like to be credited. — Kenny

**Invitación en español**

Hola, [nombre]. Crecí en El Paso y creé Next Pass Design Community para que quienes viven a ambos lados de la frontera puedan aprender sobre sistemas de diseño en español o en inglés. ¿Tendrías unos 30 minutos para revisar [una lección] y probar el ejercicio? Me ayudaría saber qué instrucción podría confundir a alguien que empieza, qué ejemplo cambiarías y qué debería demostrar el proyecto. Después te compartiré los cambios y te preguntaré cómo prefieres aparecer en los créditos. — Kenny

Record the invited person's response, assigned lesson and agreed review date privately. Ask for one specific change and one example worth keeping. Apply or discuss each suggestion. Send the revised lesson back. Only after the reviewer confirms their preferred display name, link and wording, add a dated credit beside the reviewed lesson in both languages. Anonymous review is welcome.

## Proposed El Paso pilot

Prospective host: [Fab Lab El Paso](https://fablabelpaso.org/contact-2/). Public organizational contact: info@fablabelpaso.org. No partnership or dates have been confirmed.

**Partner invitation**

Hello Fab Lab El Paso team, I'm Kenny Hopper, a designer who grew up in El Paso. I built a free English–Spanish design systems class, Next Pass Design Community. Would you be open to exploring two one-hour office hours for six to eight local beginners? I'd provide the exercises, facilitate both sessions with agreed language support, and help each learner share one reusable component. I'd love your input on where to meet, how to reach learners on both sides of the border, and what would make the pilot worth hosting. Could we arrange a short conversation?

**Invitación a la organización**

Hola, equipo de Fab Lab El Paso. Soy Kenny Hopper, diseñador originario de El Paso. Creé Next Pass Design Community, un curso gratuito de sistemas de diseño en inglés y español. ¿Les interesaría explorar dos sesiones de una hora para un grupo de seis a ocho principiantes de la región? Yo prepararía los ejercicios y facilitaría las sesiones con el apoyo lingüístico que acordemos. La meta es que cada participante pueda compartir un componente reutilizable. ¿Podríamos conversar sobre el formato, la convocatoria y lo que les gustaría lograr?

| Proposed session | Agenda | Learner takeaway |
| --- | --- | --- |
| 1 · Build together (60 min) | 10 min introductions and language preferences, 15 min compare examples, 25 min sketch a component, 10 min paired critique. | A first version with named parts and an explicit decision about when to use it. |
| 2 · Test and share (60 min, one week later) | 10 min recap, 15 min try another person's component, 20 min revise, 15 min share the result and record outcomes if desired. | A reusable component, its usage note and a concrete change made after feedback. |

Agree on the facilitator, host, languages, accessibility needs, venue and dates before opening registration or displaying the partner's name. At the end, invite each learner to show the project or confirm they shared it privately. Ask permission separately before featuring individual work. Publish the attendance, completion and sharing counts together with dates and a description of how each count was collected.
