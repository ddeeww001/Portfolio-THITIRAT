// src/features/projects/projectsData.ts
// Centralized database for all project information (English + Thai).
import { deepFreeze } from '../../shared/lib/security';
import type { Lang } from '../../shared/i18n/language';

export interface LinkItem {
  label: string;
  url: string;
}

/** Thai version of a project's text. Anything left out falls back to the English text. */
export interface ProjectTranslation {
  title?: string;
  role?: string | string[];
  /** Same order as `details`: [0] = one-line summary, then "Label: text" lines. */
  details?: string[];
  /** Same order as `gallery`. */
  captions?: string[];
}

export interface ProjectData {
  id: number;
  title: string;
  date: string;
  role: string | string[];
  details: string[];
  link: LinkItem[];
  tags?: string[]; // Optional: for filtering/categorization
  /** Static card image in /public (replaces the live website screenshot on the card). */
  image?: string;
  /** Screenshots shown in the SEE MORE modal — taken only from this project's own links / Drive files. */
  gallery?: GalleryImage[];
  th?: ProjectTranslation;
}

export interface GalleryImage {
  src: string;
  caption: string;
  /** Where this picture links to in SEE MORE. Default: the project's main link. */
  href?: string;
}

export const projectsDatabase: ProjectData[] = deepFreeze([
 /* {
    id: 8,
    title: "MY PROJECT DESIGN WEBSITE",
    date: "NOW",
    role: "Frontend & UX/UI Designer",
    details: [],
    link: [
      {
        label: "Project",
        url: "https://www.figma.com/design/f91hiWcRtLAB5SnPPrtv6U/Untitled?node-id=0-1&t=wfEWnCKOQ9U5G10H-1"
      }
    ],
    tags: ["Design", "Frontend", "UX/UI"]
  },*/
  {
    id: 13,
    title: "PokéTrade : Pokémon Card Trading Platform",
    date: "",
    role: ["UX/UI Designer", "Frontend Developer"],
    image: "/projects/poketrade-collection.webp",
    gallery: [
      { src: "/projects/poketrade-collection.webp", caption: "Collection — profile, card binder, card detail and recent trades (Figma)" },
      { src: "/projects/poketrade-find-card.webp", caption: "Find card — scan a card, see the match and the full card entry (Figma)" },
      { src: "/projects/poketrade-auction.webp", caption: "Auction flow (Figma)" },
      { src: "/projects/poketrade-ui-kit.webp", caption: "PokéTrade UI kit — colours, type, buttons and components (Figma)" },
    ],
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "A pixel-style platform for collecting, trading and selling Pokémon cards. I designed every page of the website.",
      "My role: As UX/UI Designer and Frontend Developer, I designed all the pages: the card binder, card scan and search, auction, shop, request board, seller verification and the UI kit.",
      "Teamwork: I listened to feedback from the project manager and the frontend developers, and adjusted the look of the website so it worked well for users and was practical to build."
    ],
    link: [
      { label: "Figma", url: "https://www.figma.com/design/tqLNaPKZTzfDiZ7a9vruDh/UI-Pok%C3%A9Trade?node-id=211-3520&t=5V8XoK9jpuccae32-1" }
    ],
    tags: ["UX/UI", "Frontend", "Design"],
    th: {
      title: "PokéTrade : แพลตฟอร์มซื้อขาย และแลกการ์ดโปเกมอน",
      role: ["นักออกแบบ UX/UI", "นักพัฒนา Frontend"],
      details: [
        "แพลตฟอร์มสไตล์พิกเซลสำหรับสะสม แลก และขายการ์ดโปเกมอน ฉันออกแบบหน้าเว็บทั้งหมด",
        "บทบาทของฉัน: ในฐานะนักออกแบบ UX/UI และนักพัฒนา Frontend ฉันออกแบบทุกหน้า ทั้งแฟ้มสะสมการ์ด การสแกนและค้นหาการ์ด ระบบประมูล ร้านค้า บอร์ดรับซื้อ การยืนยันตัวตนผู้ขาย และ UI kit",
        "การทำงานเป็นทีม: รับฟังความคิดเห็นจาก PM และเพื่อนที่ทำ Frontend แล้วปรับหน้าตาเว็บให้ใช้งานได้ดีและพัฒนาได้จริง"
      ],
      captions: [
        "คอลเลกชัน — โปรไฟล์ แฟ้มการ์ด รายละเอียดการ์ด และประวัติการแลก (Figma)",
        "ค้นหาการ์ด — สแกนการ์ด ดูผลที่ตรงกัน และข้อมูลการ์ดแบบเต็ม (Figma)",
        "ขั้นตอนการประมูล (Figma)",
        "UI kit ของ PokéTrade — สี ตัวอักษร ปุ่ม และคอมโพเนนต์ (Figma)"
      ]
    }
  },
  {
    id: 12,
    title: "HACKATHON : FOUND&FOUND Creature Mascot Design",
    date: "",
    role: "Mascot Designer",
    image: "/projects/found-and-found-mascot.webp",
    gallery: [
      { src: "/projects/found-and-found-mascot.webp", caption: "YUNA — mascot sheet: story, three views, reaction poses and mockups (Google Drive)" },
    ],
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "YUNA, a peacock mascot named \"Yuna\" for a beauty brand, made for the FOUND&FOUND creature mascot design competition.",
      "My role: I suggested ideas to improve the design and helped design the mascot character.",
      "The work: front, side and back views, reaction poses, and mockups such as a key chain, a website banner and a shopping bag."
    ],
    link: [
      { label: "Google Drive", url: "https://drive.google.com/file/d/1U__sCSId32JupdGr2l_DYZZeR5miaL6m/view?usp=sharing" }
    ],
    tags: ["Hackathon", "Design", "Illustration"],
    th: {
      title: "HACKATHON : ออกแบบมาสคอต FOUND&FOUND",
      role: "ผู้ออกแบบมาสคอต",
      details: [
        "YUNA มาสคอตนกยูง “Yuna” ของแบรนด์ความงาม จากการแข่งขันออกแบบมาสคอต FOUND&FOUND creature mascot design",
        "บทบาทของฉัน: เสนอความคิดเห็นเพื่อปรับดีไซน์ และช่วยออกแบบตัวละครมาสคอต",
        "ผลงาน: ภาพด้านหน้า ด้านข้าง และด้านหลัง ท่าทางแสดงอารมณ์ และม็อกอัปบนพวงกุญแจ แบนเนอร์เว็บไซต์ และถุงช้อปปิ้ง"
      ],
      captions: ["YUNA — แผ่นงานมาสคอต: เรื่องราว ภาพสามด้าน ท่าทาง และม็อกอัป (Google Drive)"]
    }
  },
  {
    id: 11,
    title: "CMU E-SPORTS FRESHMEN GAMES 2026 : End Game Design",
    date: "20 / 09 / 2026",
    role: "Graphic Designer (End game screens)",
    image: "/projects/cmu-esports-endgame-design.webp",
    gallery: [
      { src: "/projects/cmu-esports-endgame-design.webp", caption: "End game design board — Victory / Defeat overlays, results screen, match VS screen and player bracket" },
      { src: "/projects/cmu-esports-grand-finals.webp", caption: "CMU E-SPORTS FRESHMEN GAMES 2026 | GRAND FINALS — live stream (CMU ESPORTS, YouTube)" },
    ],
    details: [
      "Designed the end game screens for the CMU Esports club's FRESHMEN GAMES 2026: Victory / Defeat score overlays, the results table, the match VS screen and the player bracket.",
      "Refined the design over several feedback rounds, from the first draft to the final edit.",
      "The designs were shown on the live broadcast of the CMU E-SPORTS FRESHMEN GAMES 2026 Grand Finals."
    ],
    link: [
      { label: "Grand Finals live stream", url: "https://www.youtube.com/live/skfuqIVAbzE" }
    ],
    tags: ["Design", "Esports", "Broadcast"],
    th: {
      title: "CMU E-SPORTS FRESHMEN GAMES 2026 : ออกแบบหน้าจอจบเกม",
      role: "นักออกแบบกราฟิก (หน้าจอจบเกม)",
      details: [
        "ออกแบบหน้าจอจบเกมให้ชมรม Esports มหาวิทยาลัยเชียงใหม่ ในงาน FRESHMEN GAMES 2026 ทั้งหน้าสกอร์ชนะ/แพ้ ตารางผลการแข่งขัน หน้า VS และสายการแข่งขัน",
        "ปรับดีไซน์ตามความคิดเห็นหลายรอบ ตั้งแต่ร่างแรกจนถึงฉบับสุดท้าย",
        "งานออกแบบได้ขึ้นจอในการถ่ายทอดสดรอบชิงชนะเลิศ CMU E-SPORTS FRESHMEN GAMES 2026"
      ],
      captions: [
        "บอร์ดดีไซน์หน้าจอจบเกม — หน้าชนะ/แพ้ หน้าผลการแข่งขัน หน้า VS และสายการแข่งขัน",
        "CMU E-SPORTS FRESHMEN GAMES 2026 | รอบชิงชนะเลิศ — ถ่ายทอดสด (CMU ESPORTS, YouTube)"
      ]
    }
  },
  {
    id: 10,
    title: "CAMT Digital Contest 2026 : AI Agent Workshop",
    date: "8 / 08 / 2026",
    role: "Teaching Assistant (TA)",
    image: "/projects/camt-digital-contest-stage.webp",
    gallery: [
      { src: "/projects/camt-digital-contest-stage.webp", caption: "CAMT Digital Contest 2026 (photo: CAMT CMU news)" },
      { src: "/projects/camt-digital-contest-workshop.webp", caption: "Hands-on activities at CAMT Digital Contest 2026 (photo: CAMT CMU news)" },
      { src: "/projects/camt-digital-contest-ai-workshops.webp", caption: "AI Revolution Workshops at CAMT Digital Contest 2026 (photo: CAMT CMU news)" },
    ],
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "Helped participants install, use and build on AI Agents as a TA in the AI Agent workshop at CAMT Digital Contest 2026, Chiang Mai University.",
      "Setup: I taught participants how to install and set up the programs needed to use AI Agents on their own devices.",
      "Impact: I shared new ways of using AI, giving participants a starting point they can build on their own work."
    ],
    link: [
      { label: "CAMT news", url: "https://camt.cmu.ac.th/camt-%E0%B9%80%E0%B8%94%E0%B8%B4%E0%B8%99%E0%B8%AB%E0%B8%99%E0%B9%89%E0%B8%B2%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B9%81%E0%B8%A3%E0%B8%87%E0%B8%9A%E0%B8%B1%E0%B8%99%E0%B8%94%E0%B8%B2/" }
    ],
    tags: ["Teaching", "Workshop", "AI"],
    th: {
      title: "CAMT Digital Contest 2026 : เวิร์กช็อป AI Agent",
      role: "ผู้ช่วยสอน (TA)",
      details: [
        "เป็น TA ในเวิร์กช็อป AI Agent ของงาน CAMT Digital Contest 2026 มหาวิทยาลัยเชียงใหม่ ช่วยให้น้อง ๆ ติดตั้ง ใช้งาน และต่อยอด AI Agent ได้",
        "การติดตั้ง: สอนน้อง ๆ ติดตั้งและตั้งค่าโปรแกรมที่ต้องใช้กับ AI Agent บนเครื่องของตัวเอง",
        "สิ่งที่ได้: แนะนำวิธีใช้ AI แบบใหม่ ๆ เป็นจุดเริ่มต้นที่น้อง ๆ นำไปต่อยอดในงานของตัวเองได้"
      ],
      captions: [
        "CAMT Digital Contest 2026 (ภาพ: ข่าว CAMT CMU)",
        "กิจกรรมลงมือทำในงาน CAMT Digital Contest 2026 (ภาพ: ข่าว CAMT CMU)",
        "AI Revolution Workshops ในงาน CAMT Digital Contest 2026 (ภาพ: ข่าว CAMT CMU)"
      ]
    }
  },
  {
    // Also known as the CMU Esports "Free Fire Map-Building Competition Website" (merged card)
    id: 9,
    image: "/projects/cm-craft-map-hero.webp",
    gallery: [
      { src: "/projects/cm-craft-map-hero.webp", caption: "Competition website — hero (cmcraftmap.camt.cmu.ac.th)" },
      { src: "/projects/cm-craft-map-about.webp", caption: "About the competition section" },
      { src: "/projects/cm-craft-map-milestones.webp", caption: "Key milestones timeline" },
    ],
    title: "CM CRAFT MAP : Chiang Mai's Digital Map Design Competition",
    date: "2026",
    role: "UX/UI Designer",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "One official website with everything teams need for \"Chiang Mai's Digital Map Design Competition by Free Fire Craftland\", organised by NREL and CAMT, Chiang Mai University.",
      "Problem: Competition news was spread across Facebook and other websites, so teams had to search in many places and organisers had to post the same information again and again.",
      "Solution: We put everything in one place — regulations, tutorial, timeline (with add-to-calendar), registration and a TH/EN language switch.",
      "My role: As UX/UI Designer, I contributed design ideas and worked with teammates to solve design problems throughout the project.",
      "Helped: I designed the UI for people joining the competition can understand the website and find what they need as quickly as possible."
    ],
    link: [
      {
        label: "Website",
        url: "https://cmcraftmap.camt.cmu.ac.th/"
      }
    ],
    tags: ["UX/UI", "Esports", "Design"],
    th: {
      title: "CM CRAFT MAP : การประกวดออกแบบแผนที่ดิจิทัลเชียงใหม่",
      role: "นักออกแบบ UX/UI",
      details: [
        "เว็บไซต์ทางการที่รวมทุกอย่างที่ทีมต้องรู้สำหรับ “การประกวดออกแบบแผนที่ดิจิทัลเชียงใหม่ by Free Fire Craftland” จัดโดย NREL และ CAMT มหาวิทยาลัยเชียงใหม่",
        "ปัญหา: ข่าวการแข่งขันกระจายอยู่ทั้งใน Facebook และเว็บอื่น ๆ ทีมต้องตามหาหลายที่ ส่วนผู้จัดต้องโพสต์ข้อมูลเดิมซ้ำหลายครั้ง",
        "วิธีแก้: รวมทุกอย่างไว้ในที่เดียว ทั้งกติกา คู่มือ ไทม์ไลน์ (เพิ่มลงปฏิทินได้) การสมัคร และปุ่มเปลี่ยนภาษาไทย/อังกฤษ",
        "บทบาทของฉัน: ในฐานะนักออกแบบ UX/UI ร่วมเสนอไอเดียและแก้ปัญหาด้านดีไซน์กับเพื่อนร่วมทีมตลอดโปรเจกต์",
        "สิ่งที่ช่วยได้: ออกแบบ UI ให้ผู้เข้าแข่งขันเข้าใจเว็บไซต์ และหาสิ่งที่ต้องการเจอได้เร็วที่สุด"
      ],
      captions: [
        "เว็บไซต์การแข่งขัน — หน้าแรก (cmcraftmap.camt.cmu.ac.th)",
        "ส่วนข้อมูลเกี่ยวกับการแข่งขัน",
        "ไทม์ไลน์กำหนดการสำคัญ"
      ]
    }
  },
  {
    id: 7,
    image: "/projects/ethchiangmai-reliefmesh-cover.webp",
    gallery: [
      { src: "/projects/ethchiangmai-reliefmesh-cover.webp", caption: "Relief Mesh (ETHChiangmai Hackathon 2026)" },
      { src: "/projects/ethchiangmai-presentation.webp", caption: "Relief Mesh presentation (Canva)" },
    ],
    title: "HACKATHON : ETHChaingmai",
    date: "28 / 01 /2026 - 3 / 02 / 2026",
    role: ["Frontend Developer", "Idea & Design"],
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "Relief Mesh: a communication tool for disasters, when phone networks fail and it is hard to call for help.",
      "Problem: During a disaster, central phone and internet networks can go down, so people cannot contact rescuers or ask for help.",
      "Idea: Instead of depending on one central signal source, devices share the connection with each other (a decentralised mesh). People can also donate to cover relief costs.",
      "My role: I shared ideas during brainstorming, helped design the experience, customised parts of the homepage, and built the map feature that fetches and shows locations from an API."
    ],
    link: [
      { label: "Project", url: "https://devfolio.co/projects/relief-mesh-7406" },
      {
        label: "Presentation",
        url: "https://www.canva.com/design/DAHAEBR-F5o/kU3WI2J8YAblFhI51HkCuA/view?utm_content=DAHAEBR-F5o&utm_campaign=designshare&utm_medium=link&utm_source=viewer"
      }
    ],
    tags: ["Hackathon", "Frontend"],
    th: {
      role: ["นักพัฒนา Frontend", "ไอเดียและดีไซน์"],
      details: [
        "Relief Mesh: เครื่องมือสื่อสารยามเกิดภัยพิบัติ เมื่อสัญญาณโทรศัพท์ล่มและขอความช่วยเหลือได้ยาก",
        "ปัญหา: เมื่อเกิดภัยพิบัติ เครือข่ายโทรศัพท์และอินเทอร์เน็ตส่วนกลางอาจใช้งานไม่ได้ ทำให้ผู้ประสบภัยติดต่อหน่วยกู้ภัยหรือขอความช่วยเหลือไม่ได้",
        "ไอเดีย: แทนที่จะพึ่งแหล่งสัญญาณเดียว ให้อุปกรณ์ส่งต่อสัญญาณถึงกันเอง (เครือข่ายแบบกระจายศูนย์) และผู้คนยังบริจาคเพื่อช่วยค่าใช้จ่ายในการช่วยเหลือได้",
        "บทบาทของฉัน: ร่วมเสนอไอเดียตอนระดมความคิด ช่วยออกแบบประสบการณ์ใช้งาน ปรับแต่งหน้าแรกบางส่วน และทำฟีเจอร์แผนที่ที่ดึงและแสดงตำแหน่งจาก API"
      ],
      captions: ["Relief Mesh (ETHChiangmai Hackathon 2026)", "สไลด์นำเสนอ Relief Mesh (Canva)"]
    }
  },
  {
    id: 6,
    image: "/projects/young-dev-hackathon.webp",
    gallery: [
      { src: "/projects/young-dev-hackathon.webp", caption: "YOUNG DEV HACKATHON — team photo, CAMT, Chiang Mai University" },
    ],
    title: "YOUNG DEV HACKATHON",
    date: "11 / 01 / 2026",
    role: "Staff & Design Mentor",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "Taught young participants how to design websites and how to think about the people who will use them.",
      "What I taught: the web design process, including user flows, wireframes and basic design principles.",
      "Focus on users: I encouraged participants to think about who will use their website and what those people need.",
      "Impact: The competition helped participants discover what they enjoy and what they are good at."
    ],
    link: [
      { label: "Facebook", url: "https://www.facebook.com/share/p/1BgvpSZCgo/" }
    ],
    tags: ["Teaching", "Workshop", "UX/UI"],
    th: {
      role: "สตาฟและพี่เลี้ยงด้านการออกแบบ",
      details: [
        "สอนน้อง ๆ ผู้เข้าแข่งขันให้ออกแบบเว็บไซต์ และคิดถึงคนที่จะใช้งานเว็บนั้นจริง ๆ",
        "สิ่งที่สอน: ขั้นตอนการออกแบบเว็บ ทั้ง user flow, wireframe และหลักการออกแบบพื้นฐาน",
        "เน้นที่ผู้ใช้: ชวนน้อง ๆ คิดว่าใครจะใช้เว็บไซต์ และคนกลุ่มนั้นต้องการอะไร",
        "สิ่งที่ได้: การแข่งขันช่วยให้น้อง ๆ ค้นพบว่าตัวเองชอบอะไรและถนัดด้านไหน"
      ],
      captions: ["YOUNG DEV HACKATHON — ภาพหมู่ทีมงาน CAMT มหาวิทยาลัยเชียงใหม่"]
    }
  },
  {
    id: 5,
    image: "/projects/web3-booklet-cover.webp",
    gallery: [
      { src: "/projects/web3-booklet-cover.webp", caption: "Web3 booklet cover — CAMT DE SCI / CAMT FEST (Heyzine flipbook)" },
      { src: "/projects/camt-web3-club-booth.webp", caption: "Web3 Club booth at the CAMT event (photo: Chiang Mai University news)" },
      { src: "/projects/camt-web3-exhibits.webp", caption: "Web3 exhibits — Digital Token & Learning Playground (photo: Chiang Mai University news)" },
      { src: "/projects/camt-web3-mou-group.webp", caption: "CAMT CMU × Demo Corp. Blockchain & Web3 MOU (photo: Chiang Mai University news)" },
      { src: "/projects/camt-web3-news-cover.webp", caption: "CMU news: CAMT CMU partners with Demo Corp. on Blockchain & Web3" },
      { src: "/projects/web3-club-website.webp", caption: "CAMT Web3 Club website" },
    ],
    title: "CAMT open house",
    date: "27 / 8 / 2025",
    role: "Designer",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "A booklet and visual materials that help visitors understand Web3 and blockchain at the CAMT Open House.",
      "Goal: Web3 is a new and complex topic, so visitors needed simple materials to understand how it works.",
      "My role: I was part of the team that made the booklet explaining how Web3 works, and I designed its pages so visitors could understand the content as easily as possible.",
      "Also: I created the logo and customised the event posters."
    ],
    link: [
      { label: "Booklet", url: "https://heyzine.com/flip-book/6c7e35871a.html?ref=web3.camt.cmu.ac.th" },
      { label: "Website Web3", url: "https://web3.camt.cmu.ac.th/" },
      { label: "CMU news", url: "https://www.cmu.ac.th/th/article/9302055a-80e1-4f38-bf57-243298acb6d3" }
    ],
    tags: ["Design", "Branding", "Web3"],
    th: {
      title: "CAMT open house",
      role: "นักออกแบบ",
      details: [
        "หนังสือเล่มเล็กและสื่อภาพที่ช่วยให้ผู้เข้าชมงาน CAMT Open House เข้าใจ Web3 และบล็อกเชน",
        "เป้าหมาย: Web3 เป็นเรื่องใหม่และซับซ้อน ผู้เข้าชมจึงต้องการสื่อที่อ่านง่ายเพื่อเข้าใจว่ามันทำงานอย่างไร",
        "บทบาทของฉัน: เป็นส่วนหนึ่งของทีมที่ทำหนังสืออธิบายการทำงานของ Web3 และออกแบบหน้าต่าง ๆ ให้ผู้อ่านเข้าใจเนื้อหาได้ง่ายที่สุด",
        "นอกจากนี้: ออกแบบโลโก้และปรับแต่งโปสเตอร์ของงาน"
      ],
      captions: [
        "ปกหนังสือ Web3 — CAMT DE SCI / CAMT FEST (Heyzine flipbook)",
        "บูธชมรม Web3 ในงาน CAMT (ภาพ: ข่าวมหาวิทยาลัยเชียงใหม่)",
        "นิทรรศการ Web3 — Digital Token และ Learning Playground (ภาพ: ข่าวมหาวิทยาลัยเชียงใหม่)",
        "CAMT CMU × Demo Corp. ลงนาม MOU ด้าน Blockchain และ Web3 (ภาพ: ข่าวมหาวิทยาลัยเชียงใหม่)",
        "ข่าว มช.: CAMT CMU ร่วมมือกับ Demo Corp. ด้าน Blockchain และ Web3",
        "เว็บไซต์ชมรม CAMT Web3"
      ]
    }
  },
  {
    id: 4,
    // Dark theme first: the card picture shows the dark template and opens the dark Canva link.
    // Each gallery picture opens its own theme (href).
    gallery: [
      { src: "/projects/design-templates-dark.webp", caption: "Presentation template — Dark team (Canva)", href: "https://canva.link/y17pvr42brtzaw0" },
      { src: "/projects/design-templates-light.webp", caption: "Presentation template — Light team (Canva)", href: "https://www.canva.com/design/DAG-MThjO7s/QHk_AUP7K2tppS4AOaaVSw/view?utm_content=DAG-MThjO7s&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb480482753" },
    ],
    title: "Design templates",
    date: "4 / 11 / 2025 - 8 / 11 / 2025",
    role: "Designer",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "Reusable presentation templates (light and dark versions) for the College of Arts, Media and Technology.",
      "Problem: The department and faculty often had to design new slides again and again for different events.",
      "Solution: I designed light and dark templates that staff can reuse for many presentations.",
      "Result: Less repeated design work, and presentations that look consistent across events."
    ],
    link: [
      {
        label: "— DARK TEAM",
        url: "https://canva.link/y17pvr42brtzaw0"
      },
      {
        label: "— LIGHT TEAM",
        url: "https://www.canva.com/design/DAG-MThjO7s/QHk_AUP7K2tppS4AOaaVSw/view?utm_content=DAG-MThjO7s&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb480482753"
      }
    ],
    tags: ["Design", "Templates", "Branding"],
    th: {
      title: "เทมเพลตสไลด์นำเสนอ",
      role: "นักออกแบบ",
      details: [
        "เทมเพลตสไลด์นำเสนอที่ใช้ซ้ำได้ (ธีมสว่างและธีมมืด) สำหรับวิทยาลัยศิลปะ สื่อ และเทคโนโลยี",
        "ปัญหา: ภาควิชาและคณะต้องออกแบบสไลด์ใหม่ซ้ำ ๆ ทุกครั้งที่มีงานหรือกิจกรรม",
        "วิธีแก้: ออกแบบเทมเพลตธีมสว่างและธีมมืดที่บุคลากรนำไปใช้กับงานนำเสนอได้หลายงาน",
        "ผลลัพธ์: ลดงานออกแบบซ้ำ และงานนำเสนอมีหน้าตาเป็นแบบเดียวกันทุกกิจกรรม"
      ],
      captions: ["เทมเพลตสไลด์ — ธีมมืด (Canva)", "เทมเพลตสไลด์ — ธีมสว่าง (Canva)"]
    }
  },
  {
    id: 3,
    gallery: [
      { src: "/projects/smart-accounting-pitch-deck.webp", caption: "Smart Accounting and Management — pitch deck (Canva)" },
    ],
    title: "GROUP PROJECT : SMART ACCOUNTING AND MANAGEMENT",
    date: "27 / 8 / 2025",
    role: "Frontend developer, UX/UI Designer",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "A sales and stock system for the student-run shop at Mae Hoi Ngoen School (โรงเรียนแม่ฮ้อยเงิน), so teachers no longer record every sale by hand.",
      "Problem: Teachers had to write down every sale and stock change in the school shop by hand, which took a lot of their time.",
      "Research: I visited the school to listen to teachers and students, and practised asking questions to understand what they really needed.",
      "Design: I designed the product-selection screen and dashboards that show sales and tell the team when items need restocking.",
      "Result: Teachers spend less time on bookkeeping, and students practise selling with a real tool, like in a real job."
    ],
    link: [
      {
        label: "SMART ACCOUNTING AND MANAGEMENT",
        url: "https://www.canva.com/design/DAG-RdyzwBM/DpWwYhyVe11hhewbgSG1Aw/view?utm_content=DAG-RdyzwBM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h5d0f09fba1"
      }
    ],
    tags: ["Frontend", "UX/UI", "Dashboard"],
    th: {
      title: "โปรเจกต์กลุ่ม : ระบบบัญชีและการจัดการอัจฉริยะ",
      role: "นักพัฒนา Frontend, นักออกแบบ UX/UI",
      details: [
        "ระบบขายและจัดการสต็อกสำหรับร้านค้าที่นักเรียนดูแลในโรงเรียนแม่ฮ้อยเงิน ครูไม่ต้องจดยอดขายทุกรายการด้วยมืออีกต่อไป",
        "ปัญหา: ครูต้องจดทุกยอดขายและการเปลี่ยนแปลงสต็อกของร้านค้าโรงเรียนด้วยมือ ซึ่งใช้เวลามาก",
        "การค้นคว้า: ลงพื้นที่โรงเรียนเพื่อรับฟังครูและนักเรียน และฝึกตั้งคำถามเพื่อเข้าใจสิ่งที่พวกเขาต้องการจริง ๆ",
        "การออกแบบ: ออกแบบหน้าเลือกสินค้า และแดชบอร์ดที่แสดงยอดขายและแจ้งเตือนเมื่อสินค้าใกล้หมด",
        "ผลลัพธ์: ครูใช้เวลากับการทำบัญชีน้อยลง และนักเรียนได้ฝึกขายของด้วยเครื่องมือจริง เหมือนการทำงานจริง"
      ],
      captions: ["ระบบบัญชีและการจัดการอัจฉริยะ — สไลด์นำเสนอ (Canva)"]
    }
  },
  {
    id: 2,
    gallery: [
      { src: "/projects/central-tham-mascot.webp", caption: "Mascot design (from the project Google Drive)" },
      { src: "/projects/central-tham-mascot-sheet.webp", caption: "Mascot contest sheet (from the project Google Drive)" },
      { src: "/projects/central-tham-news.webp", caption: "Central Tham Mascot Contest announcement" },
    ],
    title: "HACKATHON : Design mascot CENTRAL THAM",
    date: "30 / 10 /2025 - 31 / 10 /2025",
    role: "Design mascot",
    details: [
      "Collaborated with a teammate to put our heads together to brainstorm and create a mascot."
    ],
    link: [
      {
        label: "Google drive",
        url: "https://drive.google.com/drive/folders/1yHbN5bEUX7J-nh5HPlfEDBv5ML67_Qqt?usp=sharing"
      },
      {
        label: "CENTRAL THAM hackathon",
        url: "https://www.centraltham.com/th/newsroom/news-and-updates/150/central-tham-mascot-contest-illustration-impact-with-central-tham?fbclid=IwVERDUANwNt5leHRuA2FlbQIxMQABHvyW9tTacB4Tazik376LqPpoJUTVxjyg2cep4NC0u2eoOM1lKEtpr4APLc_q_aem_jeqlMmr6v_LT0I8hTT1W7g"
      }
    ],
    tags: ["Hackathon", "Design", "Illustration"],
    th: {
      title: "HACKATHON : ออกแบบมาสคอต CENTRAL THAM",
      role: "ออกแบบมาสคอต",
      details: ["ร่วมกับเพื่อนร่วมทีมระดมความคิดและสร้างสรรค์มาสคอต"],
      captions: [
        "งานออกแบบมาสคอต (จาก Google Drive ของโปรเจกต์)",
        "แผ่นงานส่งประกวดมาสคอต (จาก Google Drive ของโปรเจกต์)",
        "ประกาศการประกวดมาสคอต Central Tham"
      ]
    }
  },
  {
    id: 1,
    gallery: [
      { src: "/projects/grand-suwan-brochure.webp", caption: "Brochure (from the project Google Drive)" },
      { src: "/projects/grand-suwan-flowchart.webp", caption: "Quotation workflow flowchart (from the project Google Drive)" },
    ],
    title: "GRAND SUWAN",
    date: "5 / 11 / 2024",
    role: "Fullstack Developer",
    details: [
      // details[0] = short summary on the card; all lines are listed in SEE MORE.
      "A website, quotation form and LINE integration for a family house-building business, which saves admin time.",
      "Problem: The admin had to contact each customer and fill in many details by hand, and customers asked a lot of questions about building and decorating a house.",
      "Solution: I built and designed the website on Wix, with a quotation form that collects the customer's details and sends them to LINE (Messaging API / Notify).",
      "Result: Less manual work for the admin, faster and more consistent replies, and customers can find answers on the website instead of asking every question."
    ],
    link: [
      {
        label: "Google drive",
        url: "https://drive.google.com/drive/folders/1NVeNw2uRRK6cXBaPld896XcZjgbEl7Pg?usp=sharing"
      },
      { label: "GRAND SUWAN website", url: "https://www.grandsuwanproperty.com/" }
    ],
    tags: ["Fullstack", "API Integration", "Business"],
    th: {
      role: "นักพัฒนา Fullstack",
      details: [
        "เว็บไซต์ ฟอร์มขอใบเสนอราคา และการเชื่อมต่อ LINE ให้ธุรกิจรับสร้างบ้านของครอบครัว ช่วยประหยัดเวลาของแอดมิน",
        "ปัญหา: แอดมินต้องติดต่อลูกค้าทีละคนและกรอกข้อมูลจำนวนมากด้วยมือ และลูกค้ามักถามเรื่องการสร้างและตกแต่งบ้านซ้ำ ๆ",
        "วิธีแก้: สร้างและออกแบบเว็บไซต์บน Wix พร้อมฟอร์มขอใบเสนอราคาที่เก็บข้อมูลลูกค้าแล้วส่งเข้า LINE (Messaging API / Notify)",
        "ผลลัพธ์: แอดมินทำงานด้วยมือน้อยลง ตอบลูกค้าได้เร็วและสม่ำเสมอขึ้น และลูกค้าหาคำตอบได้เองบนเว็บไซต์"
      ],
      captions: ["โบรชัวร์ (จาก Google Drive ของโปรเจกต์)", "ผังขั้นตอนการขอใบเสนอราคา (จาก Google Drive ของโปรเจกต์)"]
    }
  }
]) as unknown as ProjectData[];

/** The project's text in the requested language (Thai falls back to English field by field). */
export function localizeProject(project: ProjectData, lang: Lang): ProjectData {
  const th = project.th;
  if (lang !== 'th' || !th) return project;
  return {
    ...project,
    title: th.title ?? project.title,
    role: th.role ?? project.role,
    details: th.details ?? project.details,
    gallery: project.gallery?.map((g, i) => ({ ...g, caption: th.captions?.[i] ?? g.caption })),
  };
}

// Helper function to get all projects
export const getAllProjects = (): ProjectData[] => {
  return projectsDatabase;
};

// Helper function to get project by ID
export const getProjectById = (id: number): ProjectData | undefined => {
  return projectsDatabase.find(project => project.id === id);
};

// Helper function to filter projects by tag
export const getProjectsByTag = (tag: string): ProjectData[] => {
  return projectsDatabase.filter(project =>
    project.tags?.includes(tag)
  );
};

// Helper function to get recent projects
export const getRecentProjects = (count: number = 3): ProjectData[] => {
  return projectsDatabase.slice(0, count);
};
