# Image sources

`assets/source/` holds editable/original images outside the public web root. Published WebP/SVG/JPEG assets live in `public/`; their URLs stay unchanged when source masters are reorganized.

Run image preparation scripts from the repository root, for example:

```sh
node scripts/assets/prepare-hero-assets.mjs
node scripts/assets/prepare-stepsy-assets.mjs
node scripts/assets/prepare-hira-portrait.mjs
npm run optimize:images
```

The program generator requires the original local artwork in `assets/source/designs/program/`. That directory stays ignored, as the original `designs/` directory was. Published program images remain tracked, so a fresh clone can build without these optional masters.

Folders are grouped by brand, hero, people, products, projects, social and design originals. Historical unused originals are retained separately from published assets; do not reference them from pages. Avoid deleting a source master merely because its filename does not appear in JSX: preparation scripts may consume it.

The October 31 cleanup moved deleted code, obsolete generated assets and old build/test output into a recoverable backup outside this repository. Keep that backup private and do not deploy it.

## HIWA workshop image

Generated with the built-in image tool as a conceptual workshop illustration, not a photograph of an actual HIWA class. The public WebP sizes are 480, 800 and 1120 pixels wide.

> Use case: photorealistic-natural. Asset type: vertical 4:5 website hero photograph for Pakistan’s Hanova Industry & Workforce Academy, replacing a mock field guide card. Generate a candid editorial image in a contemporary professional training room in Pakistan. Three adult Pakistani colleagues, a woman in a muted sage shalwar kameez with dupatta seated with her laptop, a man in a light blue shirt beside her, a female facilitator in a navy tailored jacket standing and leaning slightly to point to something on their shared laptop, all naturally focused on a practical work exercise, no one looking at camera. Medium-wide eye-level shot, visible faces and laptop in central safe area for crops; soft natural side daylight, warm wooden table, restrained sage/teal and cream palette. A little quiet space at top-left above the people, for a brand label we will add in HTML. Photorealistic, natural facial and hand anatomy, no text, logos, watermarks, or visible screen writing; no staged stock-photo grins. No graphic container, borders, overlays, badges, or website UI.

## HIWA course cover images

Each curriculum has a decorative 480 × 480 WebP at `public/academy/courses/<course-slug>.webp`. Add a new cover when adding a course. The photographs are generated illustrations of possible work settings, not documentation of real HIWA delivery.

Built-in image generation shared prompt (append one scene below per image):

> Use case: photorealistic-natural. Asset: small photographic thumbnail on the right side of a professional training course card. Create a square editorial detail photograph in naturally lit everyday settings, with the key motif centered and sharply recognizable at thumbnail size. Palette: restrained natural neutrals with soft sage/teal or warm gray. Restrained composition, authentic textures, no legible text, logos, watermarks, fake floating overlays, or embedded layout. Scene:

| Course slug | Scene |
| --- | --- |
| ai-at-work | An over-the-shoulder view of a professional at a laptop with a generic AI assistant interface made of soft chat blocks and a printed review checklist next to it. |
| business-automation | A business analyst’s hand arranging a sequence of linked workflow cards on a glass planning board, one approval step marked with a simple check symbol. |
| smart-office | A well-organized shared office desk with an open laptop displaying a generic calendar and folders, a closed notebook and a small desk lamp. |
| data-business-intelligence | Close-up of a widescreen display showing a generic business analytics dashboard with teal bar charts, a trend line and a blurred table of figures. |
| digital-finance | An accountant’s hands reconciling an open spreadsheet next to a calculator and a few neatly stacked invoices, with printed details out of focus. |
| digital-sales-crm | A sales coordinator looking at a CRM board with four columns of softly rendered cards indicating stages of a sales pipeline, with a headset on the desk. |
| smart-factory | An industrial production worker holding a tablet with a factory floor and automated production line in the background; use genuine manufacturing equipment and normal safety gear. |
| smart-retail | A person scanning an unbranded boxed item with a handheld barcode scanner at a shop counter beside a point-of-sale terminal. |
| digital-clinic | A welcoming clinic reception workstation with a generic appointment calendar on a monitor, a blurred reception area beyond, no patients or records in view. |
| digital-property-office | A real-estate professional at a desk with a floor plan, a small set of house keys and a tablet showing generic property listing thumbnails. |
| smart-institution | An education administrator’s workstation with a generic admissions dashboard, a folder and a bright school corridor visible in the distance. |
| digital-supply-chain | A warehouse worker scanning a parcel beside shelves of cardboard boxes with a generic shipment tracking tablet in view. |
| smart-hospitality | A modern hotel reception counter with a simple booking-calendar screen, bell and room key card; hospitality lobby in soft focus. |
| digital-agribusiness | A farm operator holding a tablet with a simple record-keeping interface at the edge of well-ordered rows of leafy crops in soft daylight. |
| digital-project-office | Plans and a hard hat on a construction project office desk beside a tablet displaying a generic project timeline, with a real job site in the distance. |
| digital-people-operations | An HR coordinator preparing an onboarding kit with a blank lanyard and a tablet showing a generic checklist, in an approachable office. |
