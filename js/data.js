/* ==========================================================================
   EDIT THIS FILE TO PERSONALIZE YOUR PORTFOLIO!
   Everything on the page (name, email, socials, skills, projects, timeline)
   is driven by PORTFOLIO_DATA below. No need to hunt through index.html.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Milind Raj Vardhan",
    symbol: "MRV", // 3-letter monogram shown on the logo & hero card
    avatar: "assets/profile.jpg",
    department: "Chemical Science & Tech",
    institute: "NIT Patna",
    year: "1st Year (Dual Degree)",
    batch: "2026–2031",
    club: "Web & Coding Club · Team Native",
    location: "Aligarh, UP · NIT Patna",
    email: "milindraj123mrv@gmail.com",
    statusText: "NIT Patna · CST Dual Degree · WCC (Team Native)",
    heroSubtitle:
      "Originally from Aligarh, Uttar Pradesh — pursuing a 5-year Dual Degree in Chemical Science & Technology at NIT Patna. Active in Team Native (App Development) at the Web & Coding Club and a member of Sankalp (NSS NIT Patna), with experience in Python, MySQL, C, HTML, CSS & JavaScript.",
    typedItems: [
      "Team Native — App Development (WCC)",
      "Web Development (HTML, CSS & JS)",
      "C Programming Foundations",
      "Python & MySQL Projects"
    ]
  },

  socials: [
    {
      label: "GitHub",
      handle: "@milindraj123mrv-cyber",
      url: "https://github.com/milindraj123mrv-cyber",
      icon: "github"
    },
    {
      label: "LinkedIn",
      handle: "in/milindrv",
      url: "https://www.linkedin.com/in/milindrv/",
      icon: "linkedin"
    },
    {
      label: "Instagram",
      handle: "@milind.rv77",
      url: "https://www.instagram.com/milind.rv77/",
      icon: "instagram"
    },
    {
      label: "Email",
      handle: "milindraj123mrv@gmail.com",
      url: "mailto:milindraj123mrv@gmail.com",
      icon: "mail"
    }
  ],

  about: {
    paragraphs: [
      "I completed my <strong>High School at Kendriya Vidyalaya, Aligarh (Uttar Pradesh)</strong> with <strong>94.4%</strong>, followed by <strong>Intermediate at DSBM Senior Secondary School, Aligarh</strong> with <strong>89.4%</strong>. Choosing <strong>Computer Science</strong> as my 5th subject in Intermediate introduced me to programming, where I built a <strong>Marriage Bureau</strong> management project using <strong>Python and MySQL</strong>.",
      "I secured a seat at <strong>NIT Patna</strong> in the <strong>5-year Dual Degree program in Chemical Science &amp; Technology (2026&ndash;2031)</strong>, scoring a <strong>7.95 CGPA in my 1st semester</strong>. My branch covers core chemistry, chemical processes, thermodynamics, materials science, analytical methods, and practical laboratory work — focused on understanding how matter transforms and applying chemical principles to industrial, energy, and environmental fields.",
      "Separately from my coursework, I have learned the <strong>C programming language, HTML, CSS, and JavaScript</strong>. I am a member of the <strong>Web &amp; Coding Club (WCC), NIT Patna</strong>, where I am part of <strong>Team Native</strong> — primarily working on <strong>App Development</strong> while continuing to practice web development.",
      "I am also a member of <strong>Sankalp (Ghar Ghar Shiksha Ka)</strong>, a student-run social welfare initiative under <strong>NSS NIT Patna</strong> dedicated to fighting illiteracy. Through volunteer-led free classes (Class 1&ndash;10), educational and stationery support, parent-teacher engagement, and cultural activities, Sankalp works toward the academic and holistic growth of underprivileged children."
    ],
    quote:
      "Building strong academic foundations in Chemical Science & Technology while steadily growing through real projects in Web and App Development.",
    facts: [
      { label: "College", value: "NIT Patna", sub: "5-Yr Dual Degree · 7.95 CGPA (Sem 1)" },
      {
        label: "Tech Club",
        value: "WCC · Team Native",
        sub: "Web & Coding Club · App Development",
        logo: "assets/wcc-logo.png",
        logoAlt: "Web & Coding Club Logo"
      },
      {
        label: "Social Initiative",
        value: "Sankalp (NSS NITP)",
        sub: "Ghar Ghar Shiksha Ka",
        logo: "assets/sankalp-logo.jpg",
        logoAlt: "Sankalp — Ghar Ghar Shiksha Ka Logo",
        logoRound: true
      },
      { label: "Hometown", value: "Aligarh, UP", sub: "Currently studying in Patna" },
      { label: "High School", value: "Kendriya Vidyalaya", sub: "Aligarh, UP · 94.4%" },
      { label: "Intermediate", value: "DSBM Sr. Sec. School", sub: "Aligarh · 89.4% · CS (5th Subject)" },
      { label: "Languages Learned", value: "C · HTML · CSS · JS", sub: "Plus Python & MySQL" },
      { label: "Intermediate Project", value: "Marriage Bureau", sub: "Python & MySQL (4 Tables)" }
    ]
  },

  /* Periodic-style skills grid */
  skills: [
    {
      num: "01",
      symbol: "Ht",
      name: "HTML",
      category: "web",
      categoryLabel: "Web",
      level: "Learned",
      description:
        "Semantic page structure, accessible landmarks, forms, metadata, and clean document outlines learned at NIT Patna."
    },
    {
      num: "02",
      symbol: "Cs",
      name: "CSS",
      category: "web",
      categoryLabel: "Web",
      level: "Learned",
      description:
        "Responsive layouts with Flexbox and CSS Grid, custom properties (variables), dark/light themes, fluid typography, and smooth transitions."
    },
    {
      num: "03",
      symbol: "Js",
      name: "JavaScript",
      category: "web",
      categoryLabel: "Web",
      level: "Learned & Building",
      description:
        "DOM manipulation, event handling, filtering, form validation, localStorage, canvas animations, and interactive web logic."
    },
    {
      num: "04",
      symbol: "Wd",
      name: "Web Development",
      category: "web",
      categoryLabel: "Web",
      level: "Learning at WCC",
      description:
        "Actively building responsive, interactive websites and deepening frontend & web architecture skills in the Web & Coding Club, NIT Patna."
    },
    {
      num: "05",
      symbol: "Cc",
      name: "C Language",
      category: "programming",
      categoryLabel: "Programming",
      level: "Learned",
      description:
        "Core programming learned in 1st year at NIT Patna: variables, control flow, functions, arrays, strings, pointers, and structured problem solving."
    },
    {
      num: "06",
      symbol: "Py",
      name: "Python",
      category: "programming",
      categoryLabel: "Programming",
      level: "Intermediate CS",
      description:
        "Learned in Intermediate Computer Science at DSBM Senior Secondary School and used to build the Marriage Bureau management system."
    },
    {
      num: "07",
      symbol: "Sq",
      name: "MySQL",
      category: "programming",
      categoryLabel: "Programming",
      level: "Intermediate CS",
      description:
        "Relational database tables, CRUD queries, filtering, and Python-MySQL connectivity used in my Intermediate Marriage Bureau project."
    },
    {
      num: "08",
      symbol: "Ap",
      name: "App Development",
      category: "tools",
      categoryLabel: "Tools",
      level: "Team Native · WCC",
      description:
        "Primary focus inside Team Native at the Web & Coding Club, NIT Patna — learning mobile app development fundamentals, UI flows, and collaborative app building."
    },
    {
      num: "09",
      symbol: "Gt",
      name: "Git & GitHub",
      category: "tools",
      categoryLabel: "Tools",
      level: "Exploring",
      description:
        "Tracking commits, organizing project repositories, collaborating with club members, and hosting static sites on GitHub Pages."
    },
    {
      num: "10",
      symbol: "Vs",
      name: "VS Code",
      category: "tools",
      categoryLabel: "Tools",
      level: "Daily Driver",
      description:
        "Main editor for C, HTML, CSS, JavaScript, and Python practice with Live Server and browser DevTools."
    },
    {
      num: "11",
      symbol: "Ch",
      name: "Chemical Science",
      category: "science",
      categoryLabel: "Core CST",
      level: "1st Year Core",
      description:
        "Core subject in my 5-year Dual Degree at NIT Patna covering physical, organic, and inorganic chemistry, chemical processes, materials, thermodynamics, analytical methods, and laboratory fundamentals."
    },
    {
      num: "12",
      symbol: "Ma",
      name: "Engg. Maths",
      category: "science",
      categoryLabel: "Core CST",
      level: "1st Year Core",
      description:
        "Calculus, linear algebra, and differential equations forming the quantitative backbone of my engineering curriculum."
    }
  ],

  /* Projects — your real Intermediate Marriage Bureau project + portfolio */
  projects: [
    {
      id: "marriage-bureau",
      title: "Marriage Bureau Management System",
      category: "python-sql",
      categoryLabel: "Python & SQL",
      year: "Intermediate · CS",
      previewLabel: "4 MySQL Tables · PyMySQL",
      previewChip: "Completed Project",
      previewTheme: "preview-bg-indigo",
      shortDesc:
        "My Intermediate Computer Science project at DSBM Senior Secondary School, Aligarh — a menu-driven Python & MySQL system using 4 relational tables, CSV seeding, and Pickle admin storage.",
      summary:
        "Developed as my 5th-subject Computer Science project in Intermediate at DSBM Senior Secondary School, Aligarh (Marriage_Bureau.py, M_B_querries.py, dataaaa.csv). Uses PyMySQL to connect Python with a MySQL database (mrv2) containing 4 normalized tables joined by User_ID.",
      highlights: [
        "4-option CLI main menu: Administrator login (* view all joined profiles, d delete across all 4 tables), Existing User login (shows opposite-gender match results), New User Sign-Up (auto-increments User_ID using SELECT MAX(user_id)), and Help info.",
        "Automated database setup script (M_B_querries.py) creates the schema and seeds 20 initial records from dataaaa.csv using Python's csv and random modules.",
        "Uses pickle (imp_data.dat) to store and verify administrator login metadata separately from regular user credentials.",
        "Joins info1, info2, info3, and pass on User_ID to display complete profile details (height, zodiac sign, family members, occupation, salary, community, location, and marital status)."
      ],
      schemaTitle: "MySQL Schema (mrv2) & Project Files",
      schema: `Files:
  Marriage_Bureau.py  — Main CLI app (Admin, User Login, Sign Up, Help)
  M_B_querries.py     — Creates database & seeds tables from CSV
  dataaaa.csv         — 20 starter profile records (User_ID 11110–11129)
  imp_data.dat        — Binary pickle file for admin auth metadata

MySQL Tables (joined on User_ID PK):
  info1 (User_ID, First_Name, Last_Name, Gender, Email, Phone)
  info2 (User_ID, Height_in_cm, Zodiac_Sign, Member_in_Family)
  info3 (User_ID, Age, Occupation, Annual_Salary, Community, state_city)
  pass  (User_ID, password, Status)`,
      tags: ["Python", "MySQL", "PyMySQL", "CSV", "Pickle", "Intermediate CS"],
      liveUrl: "marriage-bureau.html",
      liveLabel: "Run Online",
      openOnPreviewClick: true,
      codeUrl: "https://github.com/milindraj123mrv-cyber"
    },
    {
      id: "portfolio",
      title: "Personal Developer Portfolio",
      category: "web",
      categoryLabel: "Web Dev",
      year: "2026 · NIT Patna",
      previewLabel: "index.html · style.css",
      previewChip: "Live Build",
      previewTheme: "preview-bg-teal",
      shortDesc:
        "This responsive portfolio built with HTML, CSS, and vanilla JavaScript — showcasing my journey from Aligarh schools to NIT Patna and WCC.",
      summary:
        "Created as my Web & Coding Club portfolio project using pure HTML, CSS, and JavaScript. Built cleanly with zero frameworks so every line is easy to read, customize, and extend.",
      highlights: [
        "Interactive HTML canvas background responding smoothly to cursor movement.",
        "Filterable skill grid with category tabs and a live details inspector.",
        "Persistent dark/light mode toggle, accessible project modal, and validated contact form.",
        "Single editable data file (js/data.js) for quick updates as I build new web and app projects."
      ],
      tags: ["HTML", "CSS", "JavaScript", "Canvas API"],
      liveUrl: "#home",
      codeUrl: "https://github.com/milindraj123mrv-cyber/1st_project"
    }
  ],

  timeline: [
    {
      date: "High School",
      badge: "94.4%",
      upcoming: false,
      title: "Kendriya Vidyalaya, Aligarh",
      org: "Aligarh, Uttar Pradesh",
      description:
        "Completed my High School education at Kendriya Vidyalaya, Aligarh with 94.4%, building strong core academics, curiosity in science and maths, and disciplined study habits.",
      images: [
        {
          src: "assets/kv-aligarh.jpg",
          alt: "PM Shri Kendriya Vidyalaya, Aligarh",
          caption: "PM Shri Kendriya Vidyalaya, Aligarh (U.P.)"
        }
      ],
      certificateGroup: {
        id: "kv-aligarh",
        school: "Kendriya Vidyalaya, Aligarh",
        subtitle: "Class-wise certificates from Class I to Class X",
        pill: "19 Certificates · Classes I–X",
        items: [
          {
            classLabel: "Class I",
            session: "2013–14",
            title: "LIC Student of the Year 2014",
            award: "Academic Excellence",
            issuer: "LIC of India & KV Aligarh",
            date: "07 Feb 2015",
            src: "assets/certificates/cert-01.jpg"
          },
          {
            classLabel: "Class I",
            session: "2013–14",
            title: "English Handwriting Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "24 Aug 2013",
            src: "assets/certificates/cert-16.jpg"
          },
          {
            classLabel: "Class I",
            session: "2013–14",
            title: "Hindi Handwriting Competition",
            award: "1st Position",
            issuer: "KV Aligarh",
            date: "31 Aug 2013",
            src: "assets/certificates/cert-18.jpg"
          },
          {
            classLabel: "Class I",
            session: "2013–14",
            title: "Drawing Competition",
            award: "2nd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "23 Nov 2013",
            src: "assets/certificates/cert-17.jpg"
          },
          {
            classLabel: "Class II",
            session: "2014–15",
            title: "Drawing Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "04 Jul 2014",
            src: "assets/certificates/cert-11.jpg"
          },
          {
            classLabel: "Class II",
            session: "2014–15",
            title: "English Writing Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "27 Jun 2014",
            src: "assets/certificates/cert-15.jpg"
          },
          {
            classLabel: "Class II",
            session: "2014–15",
            title: "Hindi Story Writing Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "10 Oct 2014",
            src: "assets/certificates/cert-14.jpg"
          },
          {
            classLabel: "Class III",
            session: "2015–16",
            title: "Drawing Competition",
            award: "1st Position",
            issuer: "KV Aligarh",
            date: "03 Jul 2015",
            src: "assets/certificates/cert-21.jpg"
          },
          {
            classLabel: "Class III",
            session: "2015–16",
            title: "Craft Making Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "17 Jul 2015",
            src: "assets/certificates/cert-20.jpg"
          },
          {
            classLabel: "Class III",
            session: "2015–16",
            title: "Balance Race",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "26 Feb 2016",
            src: "assets/certificates/cert-13.jpg"
          },
          {
            classLabel: "Class III",
            session: "2015–16",
            title: "Three Legs Race",
            award: "2nd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "26 Feb 2016",
            src: "assets/certificates/cert-12.jpg"
          },
          {
            classLabel: "Class III",
            session: "2015–16",
            title: "Mass Awareness Campaign (Cancer / Hepatitis-B)",
            award: "Certificate of Effort",
            issuer: "Care Promise Welfare Society (NGO)",
            date: "23 Nov 2015",
            src: "assets/certificates/cert-06.jpg"
          },
          {
            classLabel: "Class IV",
            session: "2016–17",
            title: "Drawing Competition",
            award: "2nd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "22 Apr 2016",
            src: "assets/certificates/cert-09.jpg"
          },
          {
            classLabel: "Class IV",
            session: "2016–17",
            title: "50m Race",
            award: "2nd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "28 Oct 2016",
            src: "assets/certificates/cert-19.jpg"
          },
          {
            classLabel: "Class IV",
            session: "2016–17",
            title: "Collage Painting Competition",
            award: "3rd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "21 Oct 2016",
            src: "assets/certificates/cert-08.jpg"
          },
          {
            classLabel: "Class V",
            session: "2017–18",
            title: "LIC Student of the Year 2018",
            award: "Academic Excellence",
            issuer: "LIC of India & KV Aligarh",
            date: "25 Sep 2018",
            src: "assets/certificates/cert-02.jpg"
          },
          {
            classLabel: "Class V",
            session: "2017–18",
            title: "Sack Race",
            award: "2nd Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "15 Dec 2017",
            src: "assets/certificates/cert-10.jpg"
          },
          {
            classLabel: "Class VI",
            session: "2018–19",
            title: "Essay Writing Competition",
            award: "1st Position",
            issuer: "KV Aligarh · Shivaji House",
            date: "30 Jun 2018",
            src: "assets/certificates/cert-07.jpg"
          },
          {
            classLabel: "Class X",
            session: "2022–23",
            title: "Amar Ujala Bhavishya Jyoti Vidyarthi Samman 2023",
            award: "Board Achievement",
            issuer: "Amar Ujala & Mangalayatan University",
            date: "2022–23",
            src: "assets/certificates/cert-03.jpg"
          }
        ]
      }
    },
    {
      date: "Intermediate",
      badge: "89.4% · CS Project",
      upcoming: false,
      title: "DSBM Senior Secondary School, Aligarh",
      org: "Aligarh, Uttar Pradesh · Computer Science (5th Subject)",
      description:
        "Completed senior secondary education with 89.4% and Computer Science as my 5th subject. Built my Marriage Bureau management project using Python and MySQL — my first end-to-end software and database application.",
      images: [
        {
          src: "assets/dsbm-aligarh.jpg",
          alt: "Dharam Samaj Bal Mandir Senior Secondary School, Aligarh",
          caption: "Dharam Samaj Bal Mandir Sr. Sec. School, Aligarh",
          contain: true
        }
      ],
      certificateGroup: {
        id: "dsbm-aligarh",
        school: "DSBM Senior Secondary School, Aligarh",
        subtitle: "Intermediate (PCM) academic & competition certificates",
        pill: "2 Certificates · Class XI",
        items: [
          {
            classLabel: "Class XI",
            session: "2023–24",
            title: "Class XI (PCM) Merit Award",
            award: "3rd Position",
            issuer: "Dharam Samaj Bal Mandir Sr. Sec. School",
            date: "2023–24",
            src: "assets/certificates/cert-04.jpg"
          },
          {
            classLabel: "Class XI",
            session: "2023–24",
            title: "Letter Writing Competition",
            award: "Award Certificate",
            issuer: "Dept. of Posts, India Post (Aligarh H.O.)",
            date: "07 Oct 2023",
            src: "assets/certificates/cert-05.jpg"
          }
        ]
      }
    },
    {
      date: "2026 – 2031 · 1st Year",
      badge: "Sem 1 · 7.95 CGPA",
      upcoming: false,
      title: "Secured Seat at NIT Patna — Chemical Science & Technology",
      org: "National Institute of Technology Patna · 5-Year Dual Degree",
      description:
        "Joined the 5-year Dual Degree program in Chemical Science & Technology at NIT Patna and scored 7.95 CGPA in the 1st semester. Studying chemistry, chemical processes, materials science, thermodynamics, engineering mathematics, and laboratory techniques across the institute's curriculum.",
      images: [
        {
          src: "assets/nit-patna-heritage.jpg",
          alt: "NIT Patna Ashok Rajpath Main Building",
          caption: "NIT Patna — Main Campus (Ashok Rajpath)",
          videoUrl: "https://youtu.be/o-DUdfXdCec?si=ragyKhfVP40dx6bT",
          videoLabel: "Campus Tour Video"
        },
        {
          src: "assets/nit-patna-bihta.jpg",
          alt: "NIT Patna Bihta Campus Gate",
          caption: "NIT Patna — Bihta Campus",
          videoUrl: "https://youtu.be/1v6uHRjbPaE?si=WKBpbDno348I_d4_",
          videoLabel: "Campus Tour Video"
        }
      ]
    },
    {
      date: "30 Sep 2026",
      badge: "1st Prize",
      upcoming: false,
      title: "Winner — Mehfil-e-Bollywood (Team Avengers)",
      org: "Natvansh (Drama Club, NIT Patna) · PMC outside Ganga Hostel",
      description:
        "Participated with my team 'Avengers' in the college event Mehfil-e-Bollywood presented by Natvansh at NIT Patna — and our team won 1st Prize and gold medals!",
      certificateGroup: {
        id: "mehfil-e-bollywood",
        buttonTitle: "Event Photos & Memories",
        kicker: "1st Prize Winner · Team Avengers",
        school: "Mehfil-e-Bollywood — Team Avengers",
        subtitle: "Winning moments & event poster from Natvansh's fest at NIT Patna (30 Sep 2026)",
        pill: "3 Photos · 1st Prize Winner",
        unitSingular: "Photo",
        unitPlural: "Photos",
        items: [
          {
            classLabel: "1st Prize",
            session: "30 Sep 2026",
            title: "Team Avengers — Winners with Gold Medals",
            award: "1st Prize",
            issuer: "Mehfil-e-Bollywood · NIT Patna",
            date: "30 Sep 2026",
            src: "assets/mehfil-e-bollywood/mehfil-02.jpg"
          },
          {
            classLabel: "1st Prize",
            session: "30 Sep 2026",
            title: "Medal Ceremony — Receiving 1st Prize",
            award: "Medal Moment",
            issuer: "PMC outside Ganga Hostel · NIT Patna",
            date: "30 Sep 2026",
            src: "assets/mehfil-e-bollywood/mehfil-03.jpg"
          },
          {
            classLabel: "Event Poster",
            session: "30 Sep 2026",
            title: "Natvansh Presents: Mehfil-e-Bollywood",
            award: "Official Poster",
            issuer: "Natvansh · NIT Patna",
            date: "30 Sep 2026",
            src: "assets/mehfil-e-bollywood/mehfil-01.jpg",
            contain: true
          }
        ]
      }
    },
    {
      date: "2026 · Present",
      badge: "Active",
      upcoming: false,
      title: "Member — Web & Coding Club (Team Native)",
      org: "NIT Patna · Primarily App Development",
      description:
        "Part of Team Native in the Web & Coding Club, which primarily focuses on app development. So far I have learned C, HTML, CSS, and JavaScript, and I am actively building my mobile app and web development skills alongside peers and seniors.",
      images: [
        {
          src: "assets/wcc-logo.png",
          alt: "Web and Coding Club Logo",
          caption: "Web & Coding Club · NIT Patna — Team Native (App Dev)",
          logo: true
        }
      ]
    },
    {
      date: "2026 · Present",
      badge: "Community",
      upcoming: false,
      title: "Member — Sankalp (Ghar Ghar Shiksha Ka)",
      org: "NSS Unit · NIT Patna",
      description:
        "Student-run non-profit social initiative under the National Service Scheme (NSS), NIT Patna working to eradicate illiteracy. Volunteers provide free foundational coaching (Class 1–10), moral education, stationery and academic support for deserving children, along with parent-teacher meetings and cultural celebrations like Independence Day and Republic Day for holistic development.",
      images: [
        {
          src: "assets/sankalp-logo.jpg",
          alt: "Sankalp — Ghar Ghar Shiksha Ka Logo",
          caption: "Sankalp · Ghar Ghar Shiksha Ka (NSS, NIT Patna)",
          logo: true,
          round: true
        }
      ]
    },
    {
      date: "Next Steps",
      badge: "Goals",
      upcoming: true,
      title: "Full-Stack Web Apps, Mobile Apps & Hackathons",
      org: "Looking Ahead",
      description:
        "Continuing to build strong foundations in my Chemical Science & Technology degree while developing real-world web and mobile applications, sharpening programming skills, and participating in hackathons at NIT Patna."
    }
  ]
};
