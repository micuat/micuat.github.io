import html from "choo/html";
import raw from "choo/html/raw";
import { css } from "@emotion/css";

import twemoji from "@discordapp/twemoji";

import HydraElement from "../components/hydra-element.js";

const w = 325;
const mw = 10;

const mainCss = css`
display: flex;
flex-direction: row;
flex-wrap: nowrap;
justify-content: center;
align-items: center;
align-content: center;
padding: 10px;
img.emoji {
  width: 15px;
  height: 15px;
  margin-right: 5px;
}
.windows {
  // display: flex;
  // flex-direction: row;
  // flex-wrap: wrap;
  // justify-content: flex-start;
  // align-items: baseline;
  // align-content: flex-start;
  overflow: auto;

  @media only screen and (min-width: ${ (w + mw) * 2.2 }px) {
    -moz-column-count: 2;
    -webkit-column-count: 2;
    column-count: 2;
  }

  @media only screen and (min-width: ${ (w + mw) * 3.3 }px) {
    -moz-column-count: 3;
    -webkit-column-count: 3;
    column-count: 3;
  }

  @media only screen and (min-width: ${ (w + mw) * 4.4 }px) {
    -moz-column-count: 4;
    -webkit-column-count: 4;
    column-count: 4;
  }

  @media only screen and (min-width: ${ (w + mw) * 5.5 }px) {
    -moz-column-count: 5;
    -webkit-column-count: 5;
    column-count: 5;
  }

  img {
    cursor: pointer;
  }
  button[aria-label="Maximize"] {
    cursor: pointer;
  }

  blockquote {
    padding: 0;
    margin: 0;
  }
}
img {
  width: 100%;
}
.title-bar-text {
  .icon {
    width: 15px;
    height: 15px;
    margin-right: 5px;
  }
  display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: flex-start;
	align-items: center;
	align-content: stretch;
  // text-overflow: ellipsis;
  // overflow: hidden;
  // white-space: nowrap;
  // padding: 0;
}
.window {
  page-break-inside: avoid;
  margin: ${ mw }px;
  width: ${ w }px;
  // font-size: 10pt;
  box-sizing: border-box;

	display: flex;
	flex-direction: column;
	flex-wrap: nowrap;
	justify-content: space-between;
	align-items: stretch;
	align-content: stretch;
  .window-body {
    >div {
      padding: 10px;
    }
    >div:not(:last-child) {
      margin-bottom: 10px;
    }
    fieldset {
      margin: 5px;
    }
  }
}
.window-wrap.full {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow-y: scroll;

	display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: center;
	align-items: center;
	align-content: stretch;
  .window.full {
    position: relative;
    width: 100%;
    max-width: 1024px;
    // height: 100%;
    margin: 0;
    overflow-y: scroll;
    .window-body {
      img {
        max-width: 50%;
      }
      @media only screen and (max-width: 600px) {
        display: inherit;
        img {
          max-width: 100%;
        }
      }
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: center;
      align-content: stretch;
    }
  }
}
.hydra-holder {
  z-index: -1;
  width: 100%;
  height: 100%;
  position: fixed;
}
.no-display {
  display: none;
}
.status-bar-field.progress {
  display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: center;
	align-items: stretch;
	align-content: stretch;
}
.status-bar-field.year {
  text-align: right;
}
`;

class Element {
  constructor(params) {
    this.params = params;
    this.minimized = !!params.featured === false;
    this.maximized = false;
  }
  toggleMinimize() {
    if (this.maximized) {
      this.minimized = false;
      this.maximized = false;
    }
    else {
      this.minimized = !this.minimized;
      this.maximized = false;
    }
  }
  toggleMaximize() {
    this.maximized = !this.maximized;
    this.minimized = false;
  }
  html(state, emit) {
    const currentProject = encodeURIComponent(state.params.project);

    const path = this.params.path ? encodeURIComponent(this.params.path) : 
      encodeURIComponent(this.params.title);
    if (currentProject && currentProject == path) {
      this.maximized = true;
      this.minimized = false;
    }
    else {
      this.maximized = false;
    }

    const minimize = (e) => {
      this.toggleMinimize();
      emit("render");
    }
    const maximize = (e) => {
      this.toggleMaximize();
      if (this.maximized) {
        emit("pushState", "/" + path);
      }
      else {
        emit("pushState", "/");
      }
      // emit("render");
    }

    return html`
    <div class="window-wrap">
      <div class="window" id="${ path }">
        <div class="title-bar" onclick=${ maximize }>
          <div class="title-bar-text">
            ${ this.params.icon ? html`
            <img class="icon" src="${ this.params.icon }" />
            ` : "" }
            ${ raw(twemoji.parse(this.params.title ? this.params.title : "")) }
          </div>
          <div class="title-bar-controls">
            <!-- <button aria-label="Minimize" onclick=${ minimize }></button> -->
            <button aria-label="Maximize" onclick=${ maximize }></button>
          </div>
        </div>
        <div class="window-body">
          ${ this.minimized ? "" : html`
            ${ this.params.img ? html`<img onclick=${ maximize } alt="${ this.alt }" src="${ this.params.img }" />` : "" }
            ${ this.params.alt && (this.maximized || this.params.img == null) ? html`<div><i>Alt text: ${ this.params.alt }</i></div>` : "" }
            ${ this.params.text && (this.maximized || this.params.img == null) ? html`<div>${ this.params.text }</div>` : "" }
          `}
        </div>
        <div class="status-bar">
          <div class="status-bar-field">
            ${ this.params.media }
          </div>
          ${ this.params.progress ? html`
          <div class="status-bar-field progress">
            <progress></progress>
          </div>` : "" }
          <div class="status-bar-field year">
            ${ this.params.year }
          </div>
        </div>
      </div>
    </div>
    `;
  }
}
const contents = [
  {
    featured: true,
    img: "/underconstruction.gif",
    title: "🚧#UnderConstruction",
    path: "under-construction",
    alt: "Under construction 90s banner with flickering colors on the logo.",
    // icon: "/favicon-32-new.png",
    media: "GIF",
    progress: 1,
    year: "2023-",
    text: html`
    <div>
      <div>
        The website is currently (and forever) underconstruction. After many years, it is upgraded to "Windows 7". Not sure what the next upgrade would be.
      </div>
      <div>
        GIF taken from
        <a href="http://www.textfiles.com/underconstruction/" target="_blank">here</a> (beware - many images)
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "/2026-11-10-grid.png",
    title: "grid.glitches.me",
    path: "grid-glitches-me",
    alt: "Three hand-drawn grids, shaping like a flower, swirl and curly lines shaping outline of x, on a white background.",
    icon: "/grid-favicon32.ico",
    media: "Net Art",
    year: "2026",
    text: html`
    <div>
      <div>
        The netart work grid.glitches.me is a proposal to collectively find possible permutations of grids. My first Processing sketch back in 2009 was a simple grid of vertical and horizontal lines. Since then, I have explored numerous patterns, and always came back to a simple grid. Now, I want to question how we can transform the rigidity of a grid through collective actions of gridding, drawing, knotting, twisting and remixing.
      </div>
      <div>
        Presented at Spiel und Objekt, Hochschule für Schauspielkunst Ernst Busch (2026).
      </div>
      <div>
        Try it out <a href="https://grid.glitches.me/" target="_blank">here</a>.
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "/2026-06-07-data-mama.jpg",
    title: "🤖Data Trash Snack Bar",
    path: "data-trash-snack-bar",
    alt: "Naoto on a stage in a flashy costume, walking through words projected on a wall.",
    // icon: "/favicon-32-banner.png",
    media: "Performance",
    year: "2026",
    text: html`
    <div>
      <div>
        Showing of the TalentLAB residency as a collective Data Mama (<a href="https://danxxxu.github.io/" target="_blank">Dan Xu</a>, <a href="https://yurikasyamamoto.com/" target="_blank">Yurika Yamamoto</a>, <a href="https://www.instagram.com/pinyaooo/" target="_blank">Pinyao Liu</a> and Naoto Hieda).
      </div>
      <div>
        Data Trash Snack Bar, is a scratch performance inspired by the setting and emotional exchange of an Asian snack bar or "midnight diner". We explore the problems induced by technologies like AI chatbots, including the phenomenon of "artificial intimacy". This multidisciplinary work fuses live performance, technology, and participatory processes to examine how human relationships and expertise are changing when consumers seek assistance from seemingly enlightened machine entities.
      </div>
      <div>
        Full video can be found <a href="https://vimeo.com/1203914831/b854355018" target="_blank">here</a>. Work-in-progress interactive page can be found <a href="https://data-mama.glitches.me/" target="_blank">here</a>. Dan's Data Mama gallery can be found <a href="https://danxxxu.github.io/data_trash_gallery/" target="_blank">here</a>.
      </div>
      <div>
        Supported by Théâtres de la Ville de Luxembourg. Mentored by Sarah Baltzinger & Isaiah Wilson. Photo: Bohumil Kostohryz
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "/2026-07-14-banner.jpeg",
    title: "Banner Series",
    path: "banners",
    alt: "A banner of naoto overlaid on gif images hanging on a fence blocking a path towards a church.",
    icon: "/favicon-32-banner.png",
    media: "Banner",
    year: "2021-2024",
    text: html`
    <div>
      <p>
        Best Practices in Under Construction: First shown at KHMN 2021, then at KHM Rundgang 2026 (shown above).
      </p>

      <img src="https://img.glitches.me/images/2023/07/26/naoto-new-banner.jpg" alt="Naoto's face printed on a banner with distorted background, displayed outside hiding construction material"/>

      <p>
        New Banner: First shown at KHM Rundgang 2023, then at Kunstpreis 2024 der Freunde der KHM exhibition.
      </p>

      <img src="https://naoto-portfolio.glitches.me/telliskivi-banner.jpg" alt="side-by-side image of Naoto's banner and Jorge's banner, hanging on a wooden frame of a bench"/>
      <p>
        Banners produced in 2024 for the project Stage for Digital, Contagious and Networked Bodies and Code (SFDCANBAC++) by Jorge Guevara and Naoto Hieda, supported by MODINA project.
      </p>
    </div>`,
  },
  {
    featured: true,
    img: "https://naoto-portfolio.glitches.me/lace.jpg",
    title: "♠️card.glitches.me",
    path: "card-glitches-me",
    alt: "A photo taken during a workshop. Many cards are laid on green dance floor in a random fashion. A bare foot is seen at the top.",
    // icon: "/favicon-32-banner.png",
    media: "Cards, Net art",
    year: "2025-",
    text: html`
    <div>
      <div>
The project card.glitches.me, which merges the web technology with embodied dance practices, began its trajectory by evolving the format of collectible cards created as Naoto Hieda’s artistic practice since 2022. Initially, these cards resembled trading cards with printed photos, often centered around their autobiographical content and personal memory. In 2025, Naoto decided to adapt the artistic cards in order to develop the current hybrid format: small, physical blank cards designed for quick, handwritten entries, each featuring a unique QR code to link the physical artifact to an online web counterpart.
      </div>
      <div>
      <a target="_blank" href="https://card.glitches.me/">card.glitches.me</a>
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "https://naoto-portfolio.glitches.me/2025-11-14-yoshino.jpg",
    title: "Naoto's Cards",
    path: "naotos-cards",
    alt: "Tens of naoto's cards scattered on a plinth.",
    icon: "/favicon-32.png",
    media: "Printed cards",
    year: "2022-",
    text: html`
    <div>
      <div>
        My cards, spawned from the autobiographical project
        <a href="https://soup.glitches.me"
        target="_blank">
        soup.glitches.me</a>.
      </div>
      <div>
        Exhibited at 
        <a href="https://www.interposed.de/"
        target="_blank">
        interposed</a> in October 2023, accompanied by
        <a href="https://re-coding.technology/heartbreak-cards/"
          target="_blank">
        a web publication</a>.
        Then at Kunstpreis 2024 der Freunde der KHM exhibition
        and <a href="https://www.spiral.co.jp/topics/yoshino_art_connect"
        target="_blank">
        Yoshino Art Connect Vol. 4</a> in 2025.
      </div>

      </div>
    </div>`,
  },
  {
    featured: false,
    img: "/J.GUEVARA-N.%20HIEDA-MODINA_urska%20boljkovac%20(72).jpeg",
    alt: "naoto and jorge on the stage performing in front of a green screen and a projection surface",
    title: "SFDCANBAC++",
    path: "sfdcanbac",
    icon: "/favicon-32-bp.png",
    media: "Media dance",
    year: "2024",
    text: html`
    <div>
      <p>Toured through: STL (EE), CNDB (RO) and  Kino Šiška (SI)</p>
      <p> Bodies, colorful objects, live-codes and glitter pixels continuously change their constellations on the stage – superimposing and subtracting, grouping and ungrouping – while the abundance of “actors” never arrives to a specific form.</p>
      <p> Artists: Jorge Guevara and Naoto Hieda</p>
      <p> Technical Mentorship and development: Andreia Matos, William Primett and Nuno N. Correia</p>
      <p> Tech support: Kino Šiška</p>
      <p>
      Photo: Urška Boljkovac/Kino Šiška
      </p>
      <p> The work is created within the framework of the <a href="https://modina.eu/projects/sfdcanbac/" target="_blank">MODINA</a> project.</p>
      <p>Try the interactive version <a href="https://mcdo-ux.glitches.me/" target="_blank">here</a>!</p>
    </div>`,
  },
  {
    featured: false,
    img: "/2023-06-14-syms.jpg",
    title: "📺Show You My Screen",
    path: "show-you-my-screen",
    alt: "Many windows shown on a desktop with a silhouette of Naoto.",
    media: "Net Art",
    year: "2023",
    text: html`
    <div>
      <div>
        Some net art performance. You can find the video 
        <a href="https://www.youtube.com/watch?v=rQzWtLS43mc"
        target="_blank">
        here</a>.
      </div>
    </div>`,
  },
  {
    featured: true,
    title: "🔮Who is Naoto?",
    path: "who-is-naoto",
    // icon: "/favicon-32-new.png",
    media: "Quote",
    year: "2024",
    text: html`
    <div>
      <blockquote>
Who is Naoto Hieda? Seems to me, is the essential, existential question that Naoto ask themself in every new artistic endeavor they engage into.
      </blockquote>
      <blockquote>
- <a href="https://camilosandoval.de/" target="_blank">Camilo Sandoval</a>
      </blockquote>
    </div>`,
  },
  {
    featured: true,
    img: "https://img.glitches.me/images/2022/02/13/banner.jpg",
    title: "#NaotoHieda",
    path: "naotohieda",
    alt: "An artwork of a printed banner hanging on a scaffold in a gallery space.",
    icon: "/favicon-32-nh.png",
    media: "Banner",
    year: "2022",
    text: html`
    <div>
      <div>
        <p>
          #NaotoHieda is an artwork around a computer program and a body. A screenshot of a performance using the artist’s body and a custom-made web editor for live-coding is printed as a 12-meter-wide construction banner, exhibited at Pola Museum Annex in Tokyo, Japan.
        </p>
        <p>
          Details can be found <a href="https://naotohieda.glitch.me/" target="_blank">naotohieda.glitch.me</a> as well as on <a href="https://www.creativeapplications.net/member-submissions/naotohieda-live-coding-on-a-construction-banner/" target="_blank">CreativeApplications.Net</a>.
        </p>
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "https://img.glitches.me/images/2023/07/26/20230722_KHM_RundgangDSC_0739_c_Doerthe_Boxberg_sq.jpg",
    alt: "Naoto with a shiny jacket, painting glitter nail polish on a guest's nails wearing rings.",
    title: "Naoto's Nail Salon",
    path: "nail-salon",
    icon: "/favicon-32-nail.png",
    media: "Performance",
    year: "2022-2023",
    text: html`
    <div>
      <p>
      Photo: Dörthe Boxberg
      </p>
      <p>
        <a href="https://nail.glitches.me" target="_blank">Naoto's nail salon log</a>
      </p>
      <p>
        Naoto’s Nail Salon is a nail salon by Naoto. Everyone is invited to have nails done for free. It was founded on 28th September 2022 at the National University of Colombia, Bogotá during a writing seminar as a response to a topic around hands.
      </p>
    </div>`,
  },
  {
    featured: true,
    img: "/53378405309_445f9d96f6_o.jpg",
    alt: "Media installation with construction fences, prints and projections.",
    title: "Hydra Workshops",
    path: "workshops",
    icon: "/favicon-32-dw.png",
    media: "Workshop",
    year: "2021-",
    text: html`
    <div>
      <p>
        I have been giving Hydra beginner workshops, including a youth workshop by Naoto Hieda & Franka Osthoff took place at <a href="https://www.digitale-welten.org" target="_blank">Digitale Welten 2023</a> (Photo: Lenz aka. Eray Aydin).
      </p>
      <p>
        Workshops are offered to students and artists, from 1-hour crash course (such as at <a href="https://ccfest.rocks/" target="_blank">CCFest</a> and <a href="https://www.aavistusfestival.fi/" target="_blank">Aavistus Festival</a>) to a week-long course (taught at Hochschule Luzern and HfS Ernst Busch). It can be offered in-person or online. If you are interested, please contact me for details.
      </p>
      <img src="https://naoto-portfolio.glitches.me/Aavistus_2024_HKM_Workshop_NaotoHieda_SusseSepp%C3%A4l%C3%A4-4.jpg" alt="Naoto raising their hand in front of workshop material on screen, where participants are also seen" />
      <p>
        Photo above by Susse Seppälä
      </p>
      <img src="https://naoto-portfolio.glitches.me/2026-12-18-hslu.png" alt="images of distorted and colorful A's overlaid with code editor" />
      <p>
        Performance "the dancing A" by Jana and Nina, students at Hochschule Luzern
      </p>
    </div>`,
  },
  {
    featured: false,
    img: "/aquapark.jpg",
    alt: "Abstract and colorful pattern generated by code.",
    title: "🟩IIOANA - Aqua Park (underground demo music video)",
    path: "aqua-park",
    // icon: "/favicon-32-dw.png",
    media: "Video",
    year: "2024",
    text: html`
    <div>
      <p>
      As a (low-key) collaboration with Pițipunk singer and artist IIOANA, an alternative demo music video is created by Naoto Hieda using Hydra, a live code-able video synth and coding environment that runs directly in the browser.
      </p>
      <p>
      Watch the video on <a href="https://www.youtube.com/watch?v=QX6ddYl-F8g" target="_blank">Youtube</a>
      </p>
      <p>
      Screened at the Festival Internacional de la Imagen (Manizales, Colombia)
      </p>
      <p>
      Article on <a href="https://www.creativeapplications.net/sound/iioana-aqua-park-underground-demo-music-video/g" target="_blank">CreativeApplications.Net</a>
      </p>
    </div>`,
  },
  {
    featured: true,
    img: "https://bild.glitches.me/images/2023/03/09/_DSC1986fa8b502b7cfb68e8.jpg",
    alt: "Six people gathering around and cutting vegetables collectively at night",
    title: "Naoto's Festival",
    path: "naotos-festival",
    icon: "/favicon-32-festival.png",
    media: "Exhibition, Performance",
    year: "2023",
    text: html`
    <div>
      <p>
        <a href="https://festival.naotohieda.com/" target="_blank">festival.naotohieda.com</a><br />
        Photo by Andrea Gamboa (IG <a href="https://instagram.com/acciondevista" target="_blank">@acciondevista</a>)
      </p>
    </div>`,
  },
  // {
  //   featured: false,
  //   img: "https://img.glitches.me/images/2022/08/31/IMG_1034.jpg",
  //   alt: "Naoto and Jorge posing in front of best practices printed banner on a scaffold.",
  //   title: "#BestPractices",
  //   icon: "/favicon-32-bp.png",
  //   media: "Media dance",
  //   year: "2020-",
  //   text: html`
  //   <div>
  //     <div>
  //       Project with <a href="https://jorgeguevara.myportfolio.com/" target="_blank">Jorge Guevara</a>
  //     </div>
  //     <div>
  //       Jorge Guevara and Naoto Hieda met over the internet as part of a series of meetups that Naoto organized during lockdown in April 2020, which turned into focused sessions called “Best Practices in Contemporary Dance”. Since then, on a weekly basis, Naoto Hieda in Cologne and Jorge Guevara in Brussels meet online to “practice” for an hour. We stream, distort and alter the videos of ourselves and each other both using commercial and/or open-source software to blend our bodies in the “pixel space”. We do not define what tools and components are to be used, and the practice might include spontaneous reading, writing, eating or body painting. The project is not intended to produce a performance; the practice itself is the outcome and the objective is to create a fluid, queer form of conversation between technology and bodies. Another aspect of the process is a “chat”, a casual discussion to reflect on the practice. Both the practices and chats are recorded and uploaded on YouTube as a massive online archive. The project was presented at NODE20 Festival (Frankfurt), Performing Arts Forum (Saint-Erme, France), SEADS (Space Ecologies Art and Design), IDOCDE (ImPulsTanz, Vienna), NEW NOW (Essen), Hauptsache Frei (Hamburg) as (ever-)work-in-progress.
  //     </div>
  //     <div>
  //       Details can be found on <a href="https://best-practices.glitch.me/" target="_blank">best-practices.glitch.me</a>.
  //     </div>
  //   </div>`,
  // },
  {
    featured: true,
    img: "/thesis.jpg",
    title: "📕Neuroqueerness and Decolonization in Media art",
    path: "khm-thesis",
    alt: "Thesis covered in colorful pattern, standing next to a postcard with parrots with the same color scheme.",
    media: "Publication",
    year: "2023",
    text: html`
    <div>
      <div>
        <a href="https://docs.google.com/document/d/1q2okYdz25a3lfPT4wGKN_CO2bsBR0cZN8vF8MpYPuZ0/edit?usp=sharing">read on google docs</a>
      </div>
    </div>`,
  },
  {
    featured: false,
    img: "https://bild.glitches.me/images/2022/11/05/IMG_4392.jpg",
    title: "🍊Lulogear",
    path: "lulogear",
    alt: "Black on white lithography print of a gear morphed with Lulo fruit.",
    media: "Lithography",
    year: "2022",
    text: html`
    <div>
      <div>
        Lithography print made at National University of Colombia at Vanessa Nieto's class. The motif is gears and lulo, a colombian fruit.
      </div>
      <div>
        Animated version on <a href="https://openprocessing.org/@u104460/1918170" target="_blank">OpenProcessing</a>.
      </div>
    </div>`,
  },
  {
    featured: true,
    img: "https://bild.glitches.me/images/2022/09/24/naoto_spektrum.gif",
    alt: "Video screened in an advertisement screen at a station, shown as an animated gif, counting numbers with fingers but as binary count.",
    title: "🌈#spektrum",
    path: "spektrum",
    // icon: "/favicon-32-riso.png",
    media: "Video",
    year: "2021",
    text: html`
    <div>
      <p>
        10 sec video screened at Cologne Main Station as part of ctrl-space by Christian Sievers
      </p>
      <p>
        #spektrum is a convolution of identity questions that we face, including, but not only, the gender spectrum and autism spectrum. The fingers as an analog, imperfect medium with a color spectrum of nail polish count binary numbers mimicking a self-stimulatory behavior (stimming) to provoke and to challenge the stigma of "binariness" of autism.
      </p>
    </div>`,
  },
  {
    featured: false,
    img: "https://img.glitches.me/images/2022/03/15/riso_.jpg",
    alt: "riso.glitches.me, a mass printed risograph work hanging on a wall.",
    title: "riso.glitches.me",
    path: "riso-glitches-me",
    icon: "/favicon-32-riso.png",
    media: "Risography print",
    year: "2022",
    text: html`
    <div>
      <p>
        riso.glitches.me is an artwork consisting of risograph prints of the artist’s brain and a custom-made computer program.
      </p>
      <p>
        Image processing is applied to an MRI scan pattern of the brain, and the output is printed as 2-color risograph. The image processing is sophisticatedly designed so that the printing offset of risograph generates different shading for each print from the same set of master patterns. 
      </p>
      <p>
        Details can be found on <a href="https://riso.glitches.me/" target="_blank">riso.glitches.me</a>. Photo by Pola Museum Annex.
      </p>
    </div>`,
  },
  {
    featured: false,
    img: "https://img.glitches.me/images/2022/02/26/glitchme.jpg",
    alt: "Two artist sitting across a table with colorful lights, projection on objects, and a monitor.",
    title: "🤖GlitchMe3D",
    path: "glitchme3d",
    media: "Mixed media",
    year: "2020-2022",
    text: html`
    <div>
      <p>
        Project with <a href="https://flordefuego.github.io/" target="_blank">Flor de Fuego</a> as part of fellowship at Academy for Theater and Digitality (Dortmund, Germany).
      </p>
      <p>
        GlitchMe is a laboratory of witchcraft around composition of scenic objects and decomposition of algorithms invoking a network of feedback loops. Digitality can become dreams moving and interacting in multiple spaces in a non-linear time. Through feedback loops we create windows that can open new possibilities to narrate distorted and glitched worlds.
      </p>
      <p>
        Details can be found on <a href="https://3d.glitches.me/" target="_blank">3d.glitches.me</a>.
      </p>
    </div>`,
  },
  {
    featured: true,
    // img: "https://img.glitches.me/images/2022/08/31/IMG_1034.jpg",
    title: "🖼Portfolio",
    path: "portfolio",
    media: "Net art",
    year: "2014-",
    text: html`
    <div>
      You can find a complete list of my work in my <a href="https://naoto-portfolio.glitches.me/">portfolio</a>.
    </div>`,
  },
  {
    featured: true,
    // img: "https://img.glitches.me/images/2022/08/31/IMG_1034.jpg",
    title: "🎥Credits",
    path: "credits",
    media: "Net art",
    year: "2026",
    text: html`
    <div>
      <div class="center-text">
        <span class="naoto">Naoto Hieda - full stack net artist</span>
      </div>
      <div class="center-text">
        design by <a href="https://glitches.me" target="_blank">glitches.me</a>
      </div>
      <div>
      Emojis from <a href="https://www.npmjs.com/package/@discordapp/twemoji" target="_blank">@discord/twemoji</a>.
      </div>
    </div>`,
  },
].map(e => new Element(e));

// export module
export default function(state, emit) {
  return html`
    <div class=${ mainCss }>
      <div class="windows">
        <div class="window" style="margin: 0 ${ mw }px; width: ${ w }px">
          <div class="title-bar">
            <div class="title-bar-text">
              ${ raw(twemoji.parse("👋")) }Hi!
            </div>
          </div>
          <div class="window-body">
            <div>
              Welcome to Naoto's homepage! Press image or maximize button on the top right of each window for more information.
            </div>
          </div>
        </div>
        ${ contents.map(e => e.html(state, emit)) }
      </div>
      ${ state.cache(HydraElement, 'my-hydra').render(state, emit) }
    </div>
  `;

}
