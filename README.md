# LG Services & Care, Pune

Open `index.html` directly or serve this folder with a static HTTP server. The site includes its compiled Tailwind styles, AOS, Poppins fonts, PNG artwork and MP4 films locally. Phone, WhatsApp and directions links use the original business contact details.

## Editing

Edit the content in `index.html` and the seven-part catalogue in `script.js`. Each product opens a detail view with a WhatsApp enquiry containing its name. The hero plays the three local films in `assets/films/`. Each is a silent 10-second H.264 video rendered at 1920 × 1080 and 30 fps. When a film finishes, the viewer advances from the top-load washer to the front-load washer, then to the microwave, and repeats. The viewer supports manual switching and fullscreen playback. Play or pause site motion from the hero. The initial setting follows the visitor’s reduced-motion preference.

Edit `style.css` for component styles and `tailwind.config.cjs` for Tailwind theme settings. After changing styles or utility classes, run `npm ci` and `npm run build`. The build regenerates `site.min.css` and copies AOS, Poppins and their licences to `assets/vendor/`.

## Artwork

The seven catalogue photos and both client-supplied appliance images are displayed as PNGs. The header, footer and favicon use the supplied LG logo. The hero films are 3D assembly visualisations. The front-load film follows the supplied image of the steel cabinet, drum, gasket and door. The PNG beside each MP4 is its poster.

<details>
<summary>ImageGen prompts for earlier static appliance artwork</summary>

**Top-load washer** (`assets/top-load-cabinet.png`, `assets/top-load-basket.png`, `assets/top-load-lid.png`)

Use case: product-mockup. A premium physically based product render of a dismantled TOP-LOADING washing machine in three fully separated, large photographic components on a genuinely TRANSPARENT background, ready for three independently animated layers on a website. Wide landscape 3:2 canvas, a slightly elevated three-quarter view, all pieces fully visible. Arrange as a diagonal ascending exploded assembly using the full width: lower left is a graphite metallic upright rectangular washer cabinet with a solid front (absolutely NO circular front door or front window), visible empty circular TOP opening and base; above and to the right in the center is a separate vertical-axis open-top cylindrical perforated stainless steel wash basket with closed base; highest and furthest right is the separate matching rectangular silver top-deck with its dark smoke-glass top lid opened slightly and a rear control strip. Use exactly three disconnected product islands separated by clear bands of transparent air so that each object silhouette is completely isolated from the others, no contact or overlap between silhouettes. Keep the cabinet and drum substantial in size, with realistic proportions. Restrained cool silver highlights, light blush/ruby reflections on brushed metal edges for visibility on a dark wine studio backdrop to be added later. High-end appliance catalogue photography, exceptionally clear edges. No floor, no background, no glows or shadows between components, no text, numbers, labels, arrows, extraneous small parts or logos.

**Front-load washer** (`assets/washer-exploded.png`)

Use case: product-mockup. Create a premium industrial-design studio photograph / physically based render of a dismantled modern front-load washing machine, in a wide landscape 3:2 frame. It is an exploded parts portrait for an appliance parts specialist. The floating components are neatly aligned in a diagonal line receding from near lower left toward upper right. At the back right sits the recognisable brushed titanium cabinet with non-protruding top control panel, front circular aperture; in front of it a large separate perforated silver steel drum, dark rubber gasket, and round glass porthole/door surround closest to viewer on the left. Several primary parts visibly separated by air, with the drum visibly slotted partly into the housing. Three-quarter elevated front-left view. Keep every component fully inside the frame with 5% margin. The assembly fills most of the frame, strong contemporary mechanical forms and photographic depth. Seamless near-black charcoal studio backdrop and floor (#141414), cool silver sharp specular highlights, very subtle warm golden edge light, diffuse contact shadows, refined cinematic commercial lighting. No text, no annotations, no arrows, no graphics, no logos, no distracting loose screws, no human. The image is a standalone photographic visual only.

**Microwave** (`assets/microwave-exploded.png`)

Use case: product-mockup. Wide landscape 3:2 premium industrial studio exploded-view photograph of a modern brushed-silver countertop microwave oven, silver vented outer cover lifted just above the chassis in the back right, microwave cavity and side internals visible, detached dark glass hinged front door with handle floating forward to the lower left and circular glass turntable visible inside cavity. One complete appliance neatly separated into these large mechanical components in perspective, every component within the frame, 8% padding. Three-quarter front-left view on seamless near-black charcoal #141414 background with soft contact shadows. Crisp silver edge lighting and very subtle golden rim lighting, sober premium editorial appliance catalogue quality. No instructional markings, text, logo, labels, humans, cables in foreground or any graphic overlay. A photographic visual only.

</details>
