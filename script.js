/* ==========================================================================
   Mohamed Haitham — Modern Portfolio Script
   Particle canvas, typing role ticker, EN/AR translations, theme toggle,
   scroll indicator, motion handling, and feedback form validation.
   ========================================================================== */

(function () {
  "use strict";

  const CONFIG = {
    cvPath: "assets/Mohamed-Haitham-CV.pdf",
    contactEmail: "mohaitham23@gmail.com",
    // Optional: set an HTTPS endpoint (e.g., Formspree) when deploying online.
    // Leave empty to open a prefilled mailto: draft in the user's email app.
    feedbackEndpoint: "",
    storageKeys: {
      theme: "portfolio-theme",
      lang: "portfolio-lang"
    }
  };

  const TRANSLATIONS = {
    en: {
      pageTitle: "Mohamed Haitham — Data Analysis & Python Portfolio",
      brandShort: "Mohamed.AI",
      skipLink: "Skip to main content",
      portraitAlt: "Portrait of Mohamed Haitham",
      navAria: "Primary navigation",
      nav: {
        home: "Home",
        about: "About",
        education: "Education",
        experience: "Experience",
        skills: "Skills",
        projects: "Projects",
        testimonials: "Testimonials",
        services: "Services",
        feedback: "Feedback",
        contact: "Get in touch"
      },
      controls: {
        cvShort: "CV",
        switchToLightAria: "Switch to light theme",
        switchToDarkAria: "Switch to dark theme",
        switchToArabicAria: "Switch language to Arabic",
        switchToEnglishAria: "Switch language to English",
        openMenuAria: "Open navigation menu",
        closeMenuAria: "Close navigation menu"
      },
      home: {
        greeting: "Hello, I'm",
        firstName: "Mohamed",
        lastName: "Haitham",
        subtitleRole: "AI & Data Science",
        roles: [
          "AI & Data Science",
          "Machine Learning & Data Analysis",
          "Sports Data Analysis"
        ],
        subtitle:
          "Data analysis, Python, and a growing interest in sports data. Last year of an AI and Data Science degree at Zagazig University.",
        p1: "Most of what I do is the part of a project nobody photographs: duplicated rows, dates in three formats, a column that does not add up because someone typed a zero twice. I fix that, then say what the data can and cannot answer, then draw the two or three charts that make the point. You get a short note on what I changed and why, so you can stand behind the numbers later.",
        p2: "Sports data is where I want to end up. Match and player numbers, the kind of analysis that settles an argument after a game.",
        p3: "Right now: finishing the degree, building my graduation project, taking small analysis jobs on the side.",
        ctaWork: "See my work",
        ctaHire: "Hire me",
        viewCv: "View CV",
        downloadCv: "Download CV",
        socialsAria: "Social profiles"
      },
      about: {
        title: "About",
        p1: "For a long time I assumed the interesting part of data work was the model. It is not. On ENERWISE, a four-person project on building energy use, what decided whether the analysis was right was a set of decisions about rows: what to drop, what to fill, what to leave broken and say so. I spent most of my time there, and I would do it again.",
        p2: "I am 21, I live in Zagazig, and I am in my final year of AI and Data Science at Zagazig University. Python is where I work: pandas and NumPy for cleaning and shaping, matplotlib and seaborn for the visuals, scikit-learn when a model is actually the right answer, which is less often than people expect.",
        p3: "Football is the reason I care about this. I watch it, I play it, and I would rather argue about a match with numbers than without them. Sports data is the direction: match and player analysis, done with the same care I would give any other dataset, and with the limits written down.",
        p4: "I played on the college basketball team too. We came third at university level last year. That is the whole of my sporting record and I am keeping it."
      },
      education: {
        title: "Education",
        degreeBadge: "2023 – 2027 (Expected)",
        degreeTitle: "BSc in Artificial Intelligence and Data Science",
        degreeMeta:
          "Faculty of Computers and Information, Zagazig University. Final year, expected to graduate in 2027.",
        coreTitle: "The courses that shaped how I work",
        core: [
          "Statistics",
          "Data mining and predictive analytics",
          "Machine learning",
          "Computational intelligence and neural networks",
          "Data science and exploratory data analysis",
          "Numerical analysis",
          "Operations research",
          "Natural language processing",
          "Big data",
          "High performance computing",
          "Distributed algorithms"
        ],
        restTitle: "The rest of the degree",
        rest: [
          "Data structures",
          "Databases",
          "Operating systems",
          "Computer networks",
          "Software engineering",
          "Cloud computing",
          "IoT",
          "Cybersecurity and encryption"
        ],
        trainingTitle: "Training outside the degree",
        training: [
          "National Telecommunication Institute (NTI), machine learning and data analysis, 2026. A Ministry of Communications grant, three days a week, ending in a four-person team project presented at the program showcase.",
          "ALX AI Career Essentials (AiCE), eight weeks. Certificate issued 24 September 2024.",
          "Cisco academy courses in C++ programming and Python programming."
        ],
        certAlt:
          "ALX AI Career Essentials Certificate of Achievement issued to Mohamed Haitham on 24 September 2024",
        certCaption: "ALX AI Career Essentials (AiCE) Certificate — issued 24 September 2024"
      },
      experience: {
        title: "Experience",
        lead: "No internship yet. What I have is a training program, a short course, and work I built on my own, so that is what is here.",
        items: [
          {
            title: "Machine learning and data analysis trainee, NTI, 2026",
            meta: "2026",
            body: "Three days a week on a Ministry of Communications grant, covering the path from a raw file to a presented result: statistics, preparation, model training, evaluation. The capstone was ENERWISE, our energy project. I wrote the first working version alone, handed the structure to the group when the team formed, and kept the data side: cleaning the readings, preprocessing them, and building the visualizations the final presentation used. We presented it at the showcase and answered the reviewers' questions on the analysis."
          },
          {
            title: "AI Career Essentials, ALX, 2024",
            meta: "2024",
            body: "Eight weeks on applying AI tools to real work: prompt design, AI-assisted research, and the line between where these tools help and where they mislead. Certificate issued 24 September 2024."
          },
          {
            title: "Project work of my own",
            meta: "Ongoing",
            body: "Ongoing. Everything under Projects on this page that no course asked me to build. That section says what each one is and how finished it is."
          }
        ]
      },
      skills: {
        title: "Skills",
        lead: "Grouped by what I actually reach for.",
        groups: [
          {
            title: "Most days",
            desc: "Python. pandas and NumPy for cleaning and shaping, matplotlib and seaborn for charts, Jupyter Notebook for anything exploratory. Data cleaning and preprocessing, exploratory data analysis, statistics, and writing the result up so someone else can follow it.",
            tags: [
              "Python",
              "pandas & NumPy",
              "matplotlib & seaborn",
              "Jupyter Notebook",
              "Data cleaning & preprocessing",
              "Exploratory data analysis",
              "Statistics",
              "Written analysis"
            ]
          },
          {
            title: "When the question needs it",
            desc: "scikit-learn for supervised learning and model evaluation, with predictive analytics and the neural networks coursework behind it. Natural language processing at the level of the fundamentals.",
            tags: [
              "scikit-learn",
              "Supervised learning",
              "Model evaluation",
              "Predictive analytics",
              "Neural networks",
              "NLP fundamentals"
            ]
          },
          {
            title: "The environment around it",
            desc: "Git and GitHub, SQL and relational databases, the Linux command line.",
            tags: ["Git & GitHub", "SQL & relational databases", "Linux command line"]
          },
          {
            title: "From the degree, still standing",
            desc: "C++ and object oriented programming, data structures and algorithms, operating systems, computer networks, distributed systems, high performance computing, cloud fundamentals, big data.",
            tags: [
              "C++ & OOP",
              "Data structures & algorithms",
              "Operating systems",
              "Computer networks",
              "Distributed systems",
              "High performance computing",
              "Cloud fundamentals",
              "Big data"
            ]
          },
          {
            title: "IoT",
            desc: "MQTT, sensor data, dashboards, alerting and logging. From the door project, which is the only place I have used them.",
            tags: ["MQTT", "Sensor data", "Dashboards", "Alerting & logging"]
          }
        ]
      },
      projects: {
        title: "Projects",
        lead: "Three entries. Two are built, one is in design, and each one says which.",
        items: [
          {
            title: "ENERWISE",
            status: "Live — deployed demo",
            meta: "Building energy use, four people, NTI capstone, 2026, Jupyter Notebook.",
            p1: "I wrote the first version of this alone, before there was a team. Three others joined, I handed over the structure, and I stayed on the data: cleaning the readings, preprocessing them, and building the visualisations the presentation was built on. It is finished and running at the demo below.",
            p2: "What stayed with me is how much of the answer was decided before any analysis ran. Every row you drop and every gap you fill changes the result, so those choices have to be written down.",
            link: "Live demo: enerwise.fastapicloud.dev"
          },
          {
            title: "IoT door control over MQTT",
            status: "Live — running demo, no hardware attached",
            meta: "Three people, 2026, MQTT, HTML5.",
            p1: "One HTML5 page simulates a house door, another page is the dashboard app. They never talk to each other directly: both connect to an MQTT broker, the app publishes an open or close command, the door subscribes and acts on it, and the door publishes its own state back whenever it changes, so the dashboard shows what the door is actually doing rather than what was last asked of it. Every open, close and state change lands in the dashboard's alerts and logs.",
            p2: "I built it with two classmates, and most of the work on both ends was mine.",
            p3: "It runs in the browser on a real MQTT broker, with no hardware attached. That is the honest limit of it: the next version is the same logic with a real lock and a controller board behind it.",
            p4: "This one taught me the difference between a file and a feed. A file waits for you. A feed does not, and the first message that arrives out of order teaches you why streaming is its own discipline.",
            link: "Live demo: mohaitham23.github.io/iot-door-demo"
          },
          {
            title: "Academic advisor chatbot",
            status: "In design — not built",
            meta: "Graduation project, 2026 to 2027, in design.",
            p1: "The idea: take the routine questions a faculty academic advisor answers all day, and let anyone get an answer without waiting for office hours. Right now it is a design. The problem statement and the use cases are being written, no stack is chosen, and nothing is built. I am leaving it on the page while it is unfinished because that is the honest state of it. When there is something to show, it gets the detail the other two have."
          }
        ]
      },
      testimonials: {
        title: "What people I have worked with say",
        p1: "Notes from people I have actually worked with. Each one is here because they sent it and said it could be shown.",
        p2: "A card carries three things: the name the person sent, their rating out of 5, and what they wrote. The email address stays with me and never appears on the page.",
        p3: "Right now there are no cards. Not a placeholder waiting for something flattering: nothing has come in yet. The form further down this page is where a note starts, and the first ones go up as I approve them.",
        p4: "Until there are notes to read: every deliverable comes with a short note on what I did, what I changed, and what I could not do. If your data cannot support the question you are asking, you hear that before the work starts, not after.",
        emptyTitle: "No published notes yet",
        emptyText:
          "Approved notes from collaborators or clients will appear here with only their name, rating out of 5, and message."
      },
      services: {
        title: "Services",
        lead: "Small analysis jobs. Each offer below says what you get back and how big a job it covers.",
        items: [
          {
            title: "Cleaning and preparation",
            body: "One dataset up to around 10,000 rows. You have a file that stopped being useful: duplicate rows, dates in three formats, blanks where a number should be. You get back a clean dataset and a note on every change I made, so you can defend the result later. Bigger or messier files are a different job; send me the file and I will tell you what is realistic."
          },
          {
            title: "Exploratory analysis and a written report",
            body: "One dataset, up to five pages. A first proper look at data you already have: what is in it, what stands out, what it cannot tell you. The charts that support each point come with it."
          },
          {
            title: "Charts and a simple dashboard",
            body: "A set of charts, or a dashboard that updates when the data does. Python, or a spreadsheet if that is where your team already works."
          },
          {
            title: "Sports analysis",
            body: "A single match or a single player. Or a period: a month of matches, a season to date. Performance summaries, comparisons between players or periods, and visuals you can post or present."
          },
          {
            title: "How a job runs",
            body: "You send the data or describe the problem. I tell you what is realistic and when you will have it, and if the data cannot support the question I say so at that point rather than at the end. One round of changes is included. Small cleaning jobs take a few days; anything bigger gets a schedule before I start."
          }
        ]
      },
      feedback: {
        title: "Tell me how it went",
        lead: "If we have worked together, this takes two minutes. Good and bad both welcome, and I would rather hear the bad one directly.",
        fields: {
          nameLabel: "Your name",
          namePlaceholder: "Your name",
          emailLabel: "Your email, so I can reply",
          emailPlaceholder: "name@example.com",
          ratingLabel: "Your rating out of 5",
          ratingHint: "1 means “not what I needed” and 5 means “exactly what I needed”.",
          wordsLabel: "Your words: what the work was, what worked, what you would change",
          wordsPlaceholder: "What we worked on, what went well, and what you would change"
        },
        submit: "Send it",
        afterNote:
          "What happens after you send it: it lands in my inbox and I read it. I am the one who decides which notes go up on this page, so yours appears only if I approve it, and only with the name you put in the form. Your email is never shown.",
        validationMissingCore:
          "Add your name, your rating, and a line on what we worked on, then send again.",
        validationMissingEmail:
          "Add your email address so I can reply, then send again.",
        validationInvalidEmail:
          "Please enter a valid email address so I can reply, then send again.",
        validationMissingAll:
          "Add your name, a valid email address, your rating, and a line on what we worked on, then send again.",
        thankYouMailto:
          "Your email app has been opened with a prefilled message to mohaitham23@gmail.com — please send it there so your feedback reaches me. Thank you. I read every one of these, and if yours goes on the page you will see it there.",
        thankYouDirect:
          "Thank you. I read every one of these, and if yours goes on the page you will see it there.",
        sendError:
          "Could not send directly right now. Please try emailing mohaitham23@gmail.com instead.",
        mailSubject: "Portfolio feedback from"
      },
      contact: {
        title: "Get in touch",
        lead: "Email is the fastest way to reach me and I answer within a day. A dataset that needs a proper look, a role you think I would fit, a question about anything on this page: that address reaches me.",
        emailLabel: "Email",
        linkedinLabel: "LinkedIn",
        githubLabel: "GitHub",
        locationLabel: "Location",
        locationValue: "Zagazig, Sharqia, Egypt",
        p1: "I am looking for internships and junior data roles now, and I take freelance analysis work alongside them.",
        p2: "If you would rather not write an email, the feedback form above reaches the same inbox.",
        emailCta: "Email Mohamed"
      },
      footer: {
        copy: "Mohamed Haitham — Zagazig, Sharqia, Egypt",
        backToTop: "Back to top"
      }
    },

    ar: {
      pageTitle: "محمد هيثم — أعمال تحليل البيانات وبايثون",
      brandShort: "محمد.AI",
      skipLink: "الانتقال إلى المحتوى الرئيسي",
      portraitAlt: "صورة شخصية لمحمد هيثم",
      navAria: "التنقل الرئيسي",
      nav: {
        home: "الرئيسية",
        about: "نبذة عني",
        education: "التعليم",
        experience: "الخبرة",
        skills: "المهارات",
        projects: "المشاريع",
        testimonials: "آراء العملاء",
        services: "الخدمات",
        feedback: "أرسل رأيك",
        contact: "تواصل معي"
      },
      controls: {
        cvShort: "السيرة",
        switchToLightAria: "التبديل إلى الوضع الفاتح",
        switchToDarkAria: "التبديل إلى الوضع الداكن",
        switchToArabicAria: "تبديل اللغة إلى العربية",
        switchToEnglishAria: "تبديل اللغة إلى الإنجليزية",
        openMenuAria: "فتح قائمة التنقل",
        closeMenuAria: "إغلاق قائمة التنقل"
      },
      home: {
        greeting: "مرحبًا، أنا",
        firstName: "محمد",
        lastName: "هيثم",
        subtitleRole: "الذكاء الاصطناعي وعلوم البيانات",
        roles: [
          "الذكاء الاصطناعي وعلوم البيانات",
          "تعلّم الآلة وتحليل البيانات",
          "تحليل بيانات الرياضة"
        ],
        subtitle:
          "تحليل البيانات، بايثون، واهتمام متزايد ببيانات الرياضة. في السنة الأخيرة من درجة الذكاء الاصطناعي وعلوم البيانات بجامعة الزقازيق.",
        p1: "معظم ما أفعله هو الجزء الذي لا يلتقط له أحد صورًا في المشاريع: صفوف مكررة، تواريخ بثلاث صيغ مختلفة، وعمود لا يتطابق مجموعه لأن أحدهم كتب صفرًا مرتين. أُصلح ذلك أولًا، ثم أوضح ما تستطيع البيانات الإجابة عنه وما لا تستطيع، ثم أرسم الرسمين أو الثلاثة التي توصل الفكرة. وتحصل مع النتيجة على ملاحظة قصيرة عمّا غيّرته ولماذا، لتتمكن من الاعتماد على الأرقام لاحقًا بثقة.",
        p2: "بيانات الرياضة هي المجال الذي أريد الوصول إليه. أرقام المباريات واللاعبين، ونوع التحليل الذي يحسم النقاش بعد أي مباراة.",
        p3: "حاليًا: أُنهي دراستي الجامعية، وأعمل على مشروع التخرج، وأستقبل مهام تحليل بيانات صغيرة بالتوازي.",
        ctaWork: "شاهد أعمالي",
        ctaHire: "وظّفني",
        viewCv: "عرض السيرة الذاتية",
        downloadCv: "تحميل السيرة الذاتية",
        socialsAria: "روابط التواصل المهني"
      },
      about: {
        title: "نبذة عني",
        p1: "لفترة طويلة كنت أظن أن الجزء الأهم في العمل على البيانات هو النموذج. لكنه ليس كذلك. في مشروع ENERWISE — وهو مشروع من أربعة أشخاص حول استهلاك الطاقة في المباني — ما حسم صحة التحليل كان مجموعة من القرارات حول الصفوف: ما الذي يُحذف، وما الذي يُستكمل، وما الذي يُترك كما هو مع توضيح الخلل. قضيت معظم وقتي في هذا الجزء، وسأفعل ذلك مجددًا.",
        p2: "عمري 21 عامًا، أعيش في الزقازيق، وفي سنتي الأخيرة بتخصص الذكاء الاصطناعي وعلوم البيانات في جامعة الزقازيق. أعمل أساسًا ببايثون: pandas وNumPy للتنظيف والترتيب، وmatplotlib وseaborn للرسوم، وscikit-learn عندما يكون النموذج هو الحل المناسب فعلًا — وهو أقل شيوعًا مما يتوقعه الناس.",
        p3: "كرة القدم هي السبب وراء اهتمامي بهذا المجال. أشاهدها وألعبها، وأفضل أن أتناقش حول أي مباراة بالأرقام لا بدونها. تحليل بيانات الرياضة هو الاتجاه الذي أسير فيه: تحليل المباريات واللاعبين بنفس الدقة التي أتعامل بها مع أي مجموعة بيانات أخرى، مع كتابة حدود ما تقوله البيانات بوضوح.",
        p4: "لعبت أيضًا في فريق كرة السلة بالكلية، وحققنا المركز الثالث على مستوى الجامعة العام الماضي. هذا هو كل سجلي الرياضي وأعتز به."
      },
      education: {
        title: "التعليم",
        degreeBadge: "2023 – 2027 (متوقع)",
        degreeTitle: "بكالوريوس في الذكاء الاصطناعي وعلوم البيانات",
        degreeMeta:
          "كلية الحاسبات والمعلومات، جامعة الزقازيق. السنة النهائية، والتخرج المتوقع في عام 2027.",
        coreTitle: "المقررات التي شكّلت طريقتي في العمل",
        core: [
          "الإحصاء",
          "تنقيب البيانات والتحليلات التنبؤية",
          "تعلّم الآلة",
          "الذكاء الحسابي والشبكات العصبية",
          "علوم البيانات والتحليل الاستكشافي للبيانات",
          "التحليل العددي",
          "بحوث العمليات",
          "معالجة اللغات الطبيعية",
          "البيانات الضخمة",
          "الحوسبة عالية الأداء",
          "الخوارزميات الموزعة"
        ],
        restTitle: "بقية مقررات الدرجة العلمية",
        rest: [
          "هياكل البيانات",
          "قواعد البيانات",
          "نظم التشغيل",
          "شبكات الحاسب",
          "هندسة البرمجيات",
          "الحوسبة السحابية",
          "إنترنت الأشياء (IoT)",
          "الأمن السيبراني والتشفير"
        ],
        trainingTitle: "التدريب خارج الدراسة الجامعية",
        training: [
          "المعهد القومي للاتصالات (NTI)، مسار تعلّم الآلة وتحليل البيانات، 2026. منحة من وزارة الاتصالات، ثلاثة أيام أسبوعيًا، اختُتمت بمشروع جماعي من أربعة أشخاص عُرض في يوم عرض المشاريع بالبرنامج.",
          "برنامج ALX AI Career Essentials (AiCE)، ثمانية أسابيع. صدرت الشهادة في 24 سبتمبر 2024.",
          "دورات أكاديمية سيسكو في برمجة C++ وبرمجة بايثون."
        ],
        certAlt:
          "شهادة إتمام برنامج ALX AI Career Essentials باسم محمد هيثم الصادرة في 24 سبتمبر 2024",
        certCaption: "شهادة برنامج ALX AI Career Essentials (AiCE) — صدرت في 24 سبتمبر 2024"
      },
      experience: {
        title: "الخبرة",
        lead: "لا يوجد تدريب عملي (Internship) بعد. ما لديّ هو برنامج تدريبي، ودورة قصيرة، وأعمال بنيتها بنفسي، وهذا ما أضعه هنا.",
        items: [
          {
            title: "متدرب تعلّم الآلة وتحليل البيانات، NTI، 2026",
            meta: "2026",
            body: "ثلاثة أيام أسبوعيًا ضمن منحة وزارة الاتصالات، غطت المسار كاملًا من الملف الخام إلى النتيجة النهائية المعروضة: الإحصاء، تجهيز البيانات، تدريب النماذج، والتقييم. كان مشروع التخرج هو ENERWISE، مشروع استهلاك الطاقة. كتبت أول نسخة عاملة بمفردي، وسلمت البنية الأساسية للفريق عند تشكيله، وتولّيت جانب البيانات: تنظيف القراءات، ومعالجتها، وبناء الرسوم البيانية التي اعتمد عليها العرض النهائي. قدّمنا المشروع في العرض الختامي وأجبنا عن أسئلة المراجعين حول التحليل."
          },
          {
            title: "أساسيات المسار المهني بالذكاء الاصطناعي (AiCE)، ALX، 2024",
            meta: "2024",
            body: "ثمانية أسابيع حول توظيف أدوات الذكاء الاصطناعي في العمل الحقيقي: صياغة الأوامر، والبحث بمساعدة الذكاء الاصطناعي، والفارق بين المواضع التي تفيد فيها هذه الأدوات والمواضع التي تضلّل فيها. صدرت الشهادة في 24 سبتمبر 2024."
          },
          {
            title: "مشاريعي الخاصة",
            meta: "مستمر",
            body: "مستمر. كل ما يظهر في قسم المشاريع بهذه الصفحة ولم يطلبه أي مقرر دراسي. ويوضح ذلك القسم ماهية كل مشروع ودرجة اكتماله."
          }
        ]
      },
      skills: {
        title: "المهارات",
        lead: "مجمّعة حسب ما أستخدمه فعليًا في عملي.",
        groups: [
          {
            title: "في أغلب الأيام",
            desc: "بايثون. pandas وNumPy لتنظيف البيانات وتشكيلها، وmatplotlib وseaborn للرسوم البيانية، وJupyter Notebook لكل ما هو استكشافي. تنظيف البيانات ومعالجتها المسبقة، التحليل الاستكشافي للبيانات، الإحصاء، وكتابة النتيجة بطريقة واضحة يسهل على غيري تتبّعها.",
            tags: [
              "Python",
              "pandas وNumPy",
              "matplotlib وseaborn",
              "Jupyter Notebook",
              "تنظيف البيانات ومعالجتها",
              "التحليل الاستكشافي للبيانات",
              "الإحصاء",
              "توثيق وكتابة النتائج"
            ]
          },
          {
            title: "عندما يتطلب السؤال ذلك",
            desc: "scikit-learn للتعلّم الموجه وتقييم النماذج، مدعومًا بدراسة التحليلات التنبؤية والشبكات العصبية. ومعالجة اللغات الطبيعية على مستوى الأساسيات.",
            tags: [
              "scikit-learn",
              "التعلّم الموجه",
              "تقييم النماذج",
              "التحليلات التنبؤية",
              "الشبكات العصبية",
              "أساسيات معالجة اللغات الطبيعية"
            ]
          },
          {
            title: "بيئة العمل المحيطة",
            desc: "Git وGitHub، وSQL وقواعد البيانات العلائقية، وسطر أوامر لينكس.",
            tags: ["Git وGitHub", "SQL وقواعد البيانات العلائقية", "سطر أوامر لينكس"]
          },
          {
            title: "أساسيات من الدراسة الجامعية",
            desc: "C++ والبرمجة كائنية التوجه، هياكل البيانات والخوارزميات، نظم التشغيل، شبكات الحاسب، الأنظمة الموزعة، الحوسبة عالية الأداء، أساسيات السحابة، والبيانات الضخمة.",
            tags: [
              "C++ والبرمجة كائنية التوجه",
              "هياكل البيانات والخوارزميات",
              "نظم التشغيل",
              "شبكات الحاسب",
              "الأنظمة الموزعة",
              "الحوسبة عالية الأداء",
              "أساسيات السحابة",
              "البيانات الضخمة"
            ]
          },
          {
            title: "إنترنت الأشياء (IoT)",
            desc: "MQTT، بيانات الحساسات، لوحات المتابعة، والتنبيهات وتسجيل الأحداث. من مشروع الباب، وهو المكان الوحيد الذي استخدمتها فيه.",
            tags: ["MQTT", "بيانات الحساسات", "لوحات المتابعة", "التنبيهات والتسجيل"]
          }
        ]
      },
      projects: {
        title: "المشاريع",
        lead: "ثلاثة مشاريع. اثنان مبنيان بالفعل، وواحد في مرحلة التصميم، وكل مشروع يوضح حالته.",
        items: [
          {
            title: "ENERWISE",
            status: "حي — نسخة منشورة",
            meta: "استهلاك الطاقة في المباني، أربعة أشخاص، مشروع تخرج NTI، 2026، Jupyter Notebook.",
            p1: "كتبت النسخة الأولى من هذا المشروع بمفردي قبل تشكّل الفريق. ثم انضم ثلاثة آخرون، فسلمت البنية العامة للفريق وبقيت مسؤولًا عن جانب البيانات: تنظيف القراءات، ومعالجتها، وبناء الرسوم البيانية التي استند إليها العرض التقديمي. المشروع مكتمل ويعمل الآن في النسخة التجريبية أدناه.",
            p2: "ما بقي معي من هذه التجربة هو مقدار ما يُحسم من الإجابة قبل أن يبدأ أي تحليل. كل صف تحذفه وكل فجوة تملؤها تغيّر النتيجة، ولذلك يجب تدوين تلك القرارات بوضوح.",
            link: "نسخة تجريبية مباشرة: enerwise.fastapicloud.dev"
          },
          {
            title: "التحكم في باب عبر MQTT (IoT)",
            status: "حي — نسخة تعمل بدون عتاد مادي",
            meta: "ثلاثة أشخاص، 2026، MQTT، HTML5.",
            p1: "صفحة HTML5 تحاكي باب منزل، وصفحة أخرى تمثل تطبيق لوحة التحكم. لا تتواصل الصفحتان مباشرةً أبدًا: كلتاهما تتصلان بوسيط MQTT، فيرسل التطبيق أمر الفتح أو الإغلاق، ويشترك الباب في الأمر وينفذه، ثم ينشر الباب حالته الفعلية كلما تغيّرت، بحيث تعرض لوحة التحكم ما يفعله الباب حقًا لا آخر ما طُلب منه فقط. وكل عملية فتح أو إغلاق أو تغيّر في الحالة تُسجَّل في تنبيهات وسجلات اللوحة.",
            p2: "بنيت المشروع مع زميلين، وكان معظم العمل في الطرفين من نصيبي.",
            p3: "يعمل المشروع في المتصفح عبر وسيط MQTT حقيقي، بدون أي أجهزة فعلية متصلة. هذا هو حدّه الصادق: النسخة التالية تعتمد نفس المنطق لكن مع قفل حقيقي ولوحة تحكم مادية.",
            p4: "علمني هذا المشروع الفرق بين الملف الثابت وتدفق البيانات المباشر. الملف ينتظرك، أما التدفق فلا ينتظر، وأول رسالة تصل خارج الترتيب تعلّمك لماذا تُعد معالجة البث الحي مجالًا قائمًا بذاته.",
            link: "نسخة تجريبية مباشرة: mohaitham23.github.io/iot-door-demo"
          },
          {
            title: "روبوت محادثة للإرشاد الأكاديمي",
            status: "قيد التصميم — غير مبني بعد",
            meta: "مشروع التخرج، 2026 إلى 2027، قيد التصميم.",
            p1: "الفكرة: أخذ الأسئلة المتكررة التي يجيب عنها المرشد الأكاديمي بالكلية طوال اليوم، وإتاحة الحصول على إجابة دون انتظار الساعات المكتبية. حاليًا المشروع في مرحلة التصميم؛ يجري كتابة بيان المشكلة وحالات الاستخدام، ولم تُختَر التقنيات بعد ولم يُبنَ شيء. أتركه في هذه الصفحة رغم عدم اكتماله لأن هذا هو وضعه الصادق. وعندما يصبح هناك ما يُعرض، سيأخذ نفس التفصيل الموجود في المشروعين الآخرين."
          }
        ]
      },
      testimonials: {
        title: "ما يقوله من عملت معهم",
        p1: "ملاحظات من أشخاص عملت معهم بالفعل. كل ملاحظة هنا لأن صاحبها أرسلها ووافق على عرضها.",
        p2: "تحمل كل بطاقة ثلاثة أشياء فقط: الاسم الذي أرسله الشخص، وتقييمه من 5، وما كتبه. أما البريد الإلكتروني فيبقى لديّ ولا يظهر على الصفحة أبدًا.",
        p3: "حاليًا لا توجد بطاقات. وليس هذا مكانًا مؤقتًا ينتظر كلامًا مجاملًا: ببساطة لم تصل أي ملاحظات بعد. النموذج الموجود أسفل هذه الصفحة هو نقطة البداية لأي ملاحظة، وستُعرض الأولى منها بمجرد اعتمادها.",
        p4: "وإلى أن تتوفر ملاحظات للقراءة: كل عمل أسلّمه يرافقه ملخص قصير عمّا فعلته، وما غيّرته، وما لم أستطع فعله. وإذا كانت بياناتك لا تدعم السؤال الذي تطرحه، ستسمع ذلك قبل بدء العمل لا بعده.",
        emptyTitle: "لا توجد ملاحظات منشورة بعد",
        emptyText:
          "ستظهر هنا الملاحظات المعتمدة من المتعاونين أو العملاء مع عرض الاسم والتقييم من 5 والرسالة فقط."
      },
      services: {
        title: "الخدمات",
        lead: "مهام تحليل صغيرة. كل عرض أدناه يوضح ما ستحصل عليه وحجم العمل الذي يغطيه.",
        items: [
          {
            title: "تنظيف البيانات وتجهيزها",
            body: "مجموعة بيانات واحدة تصل إلى نحو 10,000 صف. لديك ملف لم يعد صالحًا للاستخدام: صفوف مكررة، تواريخ بثلاث صيغ، وخانات فارغة حيث يفترض وجود أرقام. تحصل في المقابل على بيانات نظيفة ومذكرة توضح كل تغيير قمت به حتى تتمكن من الدفاع عن النتيجة لاحقًا. الملفات الأكبر أو الأكثر تعقيدًا لها تقدير مختلف؛ أرسل لي الملف وسأخبرك بما هو واقعي."
          },
          {
            title: "تحليل استكشافي وتقرير مكتوب",
            body: "مجموعة بيانات واحدة، حتى خمس صفحات. نظرة أولى منهجية على بيانات تمتلكها بالفعل: ما بداخلها، ما اللافت فيها، وما لا تستطيع إخبارك به، مع الرسوم البيانية الداعمة لكل نقطة."
          },
          {
            title: "رسوم بيانية ولوحة متابعة بسيطة",
            body: "مجموعة من الرسوم البيانية، أو لوحة متابعة تتحدّث عند تحديث البيانات. باستخدام بايثون، أو عبر جداول البيانات إذا كان فريقك يعمل بها بالفعل."
          },
          {
            title: "التحليل الرياضي",
            body: "مباراة واحدة أو لاعب واحد، أو فترة محددة: شهر من المباريات أو موسم حتى تاريخه. ملخصات أداء، ومقارنات بين اللاعبين أو الفترات، ورسوم مرئية يمكنك نشرها أو عرضها."
          },
          {
            title: "كيف تسير المهمة",
            body: "ترسل البيانات أو تصف المشكلة. أخبرك بما هو واقعي ومتى ستستلم العمل، وإذا كانت البيانات لا تدعم السؤال المطلوب أقول ذلك في هذه المرحلة لا في النهاية. يشمل العمل جولة تعديلات واحدة. مهام التنظيف الصغيرة تستغرق بضعة أيام، وأي عمل أكبر يُحدَّد له جدول زمني قبل البدء."
          }
        ]
      },
      feedback: {
        title: "أخبرني كيف سار العمل",
        lead: "إذا كنا قد عملنا معًا، فهذا يستغرق دقيقتين. أرحب بالرأي الجيد والسيئ معًا، وأفضّل سماع النقد مباشرة.",
        fields: {
          nameLabel: "اسمك",
          namePlaceholder: "اسمك",
          emailLabel: "بريدك الإلكتروني، لأتمكن من الرد",
          emailPlaceholder: "name@example.com",
          ratingLabel: "تقييمك من 5",
          ratingHint: "1 يعني «ليس ما احتجت إليه» و5 يعني «بالضبط ما احتجت إليه».",
          wordsLabel: "كلماتك: ما كان العمل، وما الذي نجح، وما الذي كنت ستغيّره",
          wordsPlaceholder: "عمّا عملنا عليه، وما سار بشكل جيد، وما كنت ستغيّره"
        },
        submit: "أرسلها",
        afterNote:
          "ما يحدث بعد الإرسال: تصل الرسالة إلى بريدي الوارد وأقرؤها. أنا من يقرر أي الملاحظات يُنشر على هذه الصفحة، لذا لن تظهر ملاحظتك إلا إذا وافقت عليها، وبالاسم الذي كتبته في النموذج فقط. ولا يُعرض بريدك الإلكتروني أبدًا.",
        validationMissingCore:
          "أضف اسمك، وتقييمك، وسطرًا عمّا عملنا عليه معًا، ثم أعد الإرسال.",
        validationMissingEmail:
          "أضف بريدك الإلكتروني حتى أتمكن من الرد عليك، ثم أعد الإرسال.",
        validationInvalidEmail:
          "يرجى إدخال بريد إلكتروني صحيح حتى أتمكن من الرد عليك، ثم أعد الإرسال.",
        validationMissingAll:
          "أضف اسمك، وبريدًا إلكترونيًا صحيحًا، وتقييمك، وسطرًا عمّا عملنا عليه معًا، ثم أعد الإرسال.",
        thankYouMailto:
          "تم فتح تطبيق البريد الإلكتروني لديك برسالة جاهزة إلى mohaitham23@gmail.com — يُرجى إرسالها من هناك حتى تصلني ملاحظاتك. شكرًا لك. أقرأ كل رسالة من هذه الرسائل، وإذا نُشرت رسالتك على الصفحة فستراها هنا.",
        thankYouDirect:
          "شكرًا لك. أقرأ كل رسالة من هذه الرسائل، وإذا نُشرت رسالتك على الصفحة فستراها هنا.",
        sendError:
          "تعذر الإرسال المباشر حاليًا. يرجى مراسلتي عبر البريد الإلكتروني mohaitham23@gmail.com.",
        mailSubject: "ملاحظة حول العمل من"
      },
      contact: {
        title: "تواصل معي",
        lead: "البريد الإلكتروني هو أسرع طريقة للوصول إليّ وأرد خلال يوم واحد. مجموعة بيانات تحتاج إلى فحص دقيق، أو فرصة ترى أنها تناسبني، أو سؤال عن أي شيء في هذه الصفحة: هذا العنوان يصلني مباشرة.",
        emailLabel: "البريد الإلكتروني",
        linkedinLabel: "لينكدإن",
        githubLabel: "جيت هاب",
        locationLabel: "الموقع",
        locationValue: "الزقازيق، الشرقية، مصر",
        p1: "أبحث حاليًا عن فرص تدريب عملي (Internships) وأدوار مبتدئة في تحليل البيانات، وأقبل أعمال التحليل الحرة بالتوازي معها.",
        p2: "وإذا كنت تفضل عدم كتابة رسالة بريد إلكتروني، فإن نموذج الملاحظات أعلاه يصل إلى نفس البريد الوارد.",
        emailCta: "راسل محمد عبر البريد"
      },
      footer: {
        copy: "محمد هيثم — الزقازيق، الشرقية، مصر",
        backToTop: "العودة للأعلى"
      }
    }
  };

  const htmlEl = document.documentElement;
  const bodyEl = document.body;

  const themeToggleBtn = document.getElementById("theme-toggle");
  const langToggleBtn = document.getElementById("lang-toggle");
  const langLabelEl = document.getElementById("lang-label");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackStatus = document.getElementById("feedback-status");
  const cursorAccent = document.querySelector(".cursor-accent");
  const cursorDot = document.querySelector(".cursor-dot");
  const typingRoleEl = document.getElementById("typing-role");

  let currentLang = htmlEl.getAttribute("lang") === "ar" ? "ar" : "en";
  let currentTheme = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
  let lastFormState = null;
  let typingTimer = null;

  function getNestedValue(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      if (acc && Object.prototype.hasOwnProperty.call(acc, key)) {
        return acc[key];
      }
      return undefined;
    }, obj);
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors
    }
  }

  /* ------------------------------------------------------------------------
     CV Links
     ------------------------------------------------------------------------ */
  function initCvLinks() {
    const filename = CONFIG.cvPath.split("/").pop() || "Mohamed-Haitham-CV.pdf";
    document.querySelectorAll('[data-cv-action="view"]').forEach(function (link) {
      link.setAttribute("href", CONFIG.cvPath);
    });
    document.querySelectorAll('[data-cv-action="download"]').forEach(function (link) {
      link.setAttribute("href", CONFIG.cvPath);
      link.setAttribute("download", filename);
    });
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", currentTheme);
    safeStorageSet(CONFIG.storageKeys.theme, currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", currentTheme === "light" ? "#F5F5DC" : "#132440");
    }

    updateThemeAria();
  }

  function updateThemeAria() {
    const dict = TRANSLATIONS[currentLang];
    const nextIsLight = currentTheme === "dark";
    themeToggleBtn.setAttribute(
      "aria-label",
      nextIsLight ? dict.controls.switchToLightAria : dict.controls.switchToDarkAria
    );
    themeToggleBtn.setAttribute("aria-pressed", String(currentTheme === "light"));
  }

  /* ------------------------------------------------------------------------
     Typing Role Ticker
     ------------------------------------------------------------------------ */
  function startTypingTicker() {
    if (!typingRoleEl) return;
    if (typingTimer) {
      window.clearTimeout(typingTimer);
      typingTimer = null;
    }

    const roles = TRANSLATIONS[currentLang].home.roles;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !roles || !roles.length) {
      typingRoleEl.textContent = TRANSLATIONS[currentLang].home.subtitleRole;
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const target = roles[roleIdx];
      if (!deleting) {
        if (charIdx < target.length) {
          charIdx += 1;
          typingRoleEl.textContent = target.slice(0, charIdx);
          typingTimer = window.setTimeout(tick, 55);
        } else {
          deleting = true;
          typingTimer = window.setTimeout(tick, 1800);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          typingRoleEl.textContent = target.slice(0, charIdx);
          typingTimer = window.setTimeout(tick, 32);
        } else {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          typingTimer = window.setTimeout(tick, 320);
        }
      }
    }

    typingRoleEl.textContent = roles[0];
    deleting = true;
    typingTimer = window.setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
     Language & RTL
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const dict = TRANSLATIONS[currentLang];

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = dict.pageTitle;
    safeStorageSet(CONFIG.storageKeys.lang, currentLang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = getNestedValue(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-placeholder"));
      if (typeof value === "string") {
        el.setAttribute("placeholder", value);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-aria"));
      if (typeof value === "string") {
        el.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const value = getNestedValue(dict, el.getAttribute("data-i18n-alt"));
      if (typeof value === "string") {
        el.setAttribute("alt", value);
      }
    });

    langLabelEl.textContent = currentLang === "en" ? "العربية" : "English";
    langToggleBtn.setAttribute(
      "aria-label",
      currentLang === "en" ? dict.controls.switchToArabicAria : dict.controls.switchToEnglishAria
    );
    langToggleBtn.setAttribute("aria-pressed", String(currentLang === "ar"));

    updateThemeAria();
    updateMenuAria();
    startTypingTicker();

    if (lastFormState && !feedbackStatus.hidden) {
      showFormStatus(lastFormState.type, lastFormState.key);
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Nav Drawer
     ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    updateMenuAria();
  }

  function updateMenuAria() {
    const dict = TRANSLATIONS[currentLang];
    const isOpen = primaryNav.classList.contains("is-open");
    menuToggleBtn.setAttribute(
      "aria-label",
      isOpen ? dict.controls.closeMenuAria : dict.controls.openMenuAria
    );
  }

  /* ------------------------------------------------------------------------
     Scroll Spy
     ------------------------------------------------------------------------ */
  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrollSpy() {
    if (!sections.length) return;
    const progressBar = document.getElementById("scroll-progress");

    function updateActiveOnScroll() {
      const scrollY = window.scrollY;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (progressBar) {
        const maxScroll = Math.max(1, docHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
        progressBar.style.width = pct + "%";
      }

      if (scrollY < 80) {
        setActiveNav(sections[0].id);
        return;
      }

      if (viewportBottom >= docHeight - 24) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }

      const offset = 140;
      let activeId = sections[0].id;
      for (let i = 0; i < sections.length; i += 1) {
        if (sections[i].getBoundingClientRect().top <= offset) {
          activeId = sections[i].id;
        }
      }
      setActiveNav(activeId);
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            updateActiveOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    updateActiveOnScroll();
  }

  /* ------------------------------------------------------------------------
     Lightweight Particle Canvas
     ------------------------------------------------------------------------ */
  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let pointer = { x: -9999, y: -9999 };

    window.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType === "mouse") {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
        }
      },
      { passive: true }
    );

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      const count = Math.min(55, Math.max(22, Math.floor((width * height) / 28000)));
      particles = [];
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.8,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          alpha: Math.random() * 0.45 + 0.25
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = currentTheme === "light";
      const dotColor = isLight ? "255, 143, 0" : "255, 77, 109";
      const linkDist = 135;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * (isLight ? 0.22 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(" + dotColor + ", " + lineAlpha + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = "rgba(" + dotColor + ", " + ((1 - pdist / 160) * 0.28) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + dotColor + ", " + p.alpha + ")";
        ctx.fill();
      }

      window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     Reveal & Desktop Pointer Effects
     ------------------------------------------------------------------------ */
  function initMotion() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      htmlEl.classList.add("reveal-ready");
      const revealInViewport = function () {
        revealEls.forEach(function (el) {
          if (el.classList.contains("is-visible")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
            el.classList.add("is-visible");
          }
        });
      };

      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.01,
          rootMargin: "80px 0px 80px 0px"
        }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });

      revealInViewport();
      window.addEventListener("scroll", revealInViewport, { passive: true });
      window.addEventListener("hashchange", function () {
        window.requestAnimationFrame(revealInViewport);
      });
    }

    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !hasFinePointer || !cursorAccent) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let rafId = null;

    function renderPointer() {
      htmlEl.style.setProperty("--mouse-x", mouseX + "px");
      htmlEl.style.setProperty("--mouse-y", mouseY + "px");
      const offset = bodyEl.classList.contains("cursor-hover") ? 22 : 15;
      cursorAccent.style.transform =
        "translate3d(" + (mouseX - offset) + "px, " + (mouseY - offset) + "px, 0)";
      if (cursorDot) {
        cursorDot.style.transform =
          "translate3d(" + (mouseX - 3.5) + "px, " + (mouseY - 3.5) + "px, 0)";
      }
      rafId = null;
    }

    window.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType !== "mouse") return;
        if (!bodyEl.classList.contains("has-pointer")) {
          bodyEl.classList.add("has-pointer");
        }
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(renderPointer);
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", function () {
      bodyEl.classList.remove("has-pointer", "cursor-hover");
    });

    const interactiveSelector = "a, button, input, textarea, .rating-option";
    document.addEventListener("pointerover", function (event) {
      if (event.target.closest(interactiveSelector)) {
        bodyEl.classList.add("cursor-hover");
      }
    });
    document.addEventListener("pointerout", function (event) {
      if (event.target.closest(interactiveSelector)) {
        bodyEl.classList.remove("cursor-hover");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Feedback Form Validation & Submission
     ------------------------------------------------------------------------ */
  function showFormStatus(type, messageKey) {
    const dict = TRANSLATIONS[currentLang];
    lastFormState = { type: type, key: messageKey };
    feedbackStatus.textContent = dict.feedback[messageKey] || "";
    feedbackStatus.className = "form-status " + (type === "error" ? "is-error" : "is-success");
    feedbackStatus.hidden = false;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function buildMailtoUrl(name, email, rating, words) {
    const dict = TRANSLATIONS[currentLang];
    const subject = dict.feedback.mailSubject + " " + name;
    const bodyLines = [
      "Name: " + name,
      "Email: " + email,
      "Rating: " + rating + " / 5",
      "",
      "Feedback:",
      words
    ];
    return (
      "mailto:" +
      encodeURIComponent(CONFIG.contactEmail) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(bodyLines.join("\n"))
    );
  }

  async function submitFeedback(payload) {
    if (CONFIG.feedbackEndpoint) {
      const response = await fetch(CONFIG.feedbackEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }
      return "direct";
    }

    window.location.href = buildMailtoUrl(payload.name, payload.email, payload.rating, payload.words);
    return "mailto";
  }

  function initFeedbackForm() {
    if (!feedbackForm) return;

    feedbackForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("feedback-name");
      const emailInput = document.getElementById("feedback-email");
      const wordsInput = document.getElementById("feedback-words");
      const ratingChecked = feedbackForm.querySelector('input[name="rating"]:checked');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const words = wordsInput.value.trim();
      const rating = ratingChecked ? ratingChecked.value : "";

      const missingCore = !name || !rating || !words;
      const missingEmail = !email;
      const invalidEmail = !missingEmail && !isValidEmail(email);

      if (missingCore && (missingEmail || invalidEmail)) {
        showFormStatus("error", "validationMissingAll");
        if (!name) nameInput.focus();
        else if (missingEmail || invalidEmail) emailInput.focus();
        else wordsInput.focus();
        return;
      }

      if (missingCore) {
        showFormStatus("error", "validationMissingCore");
        if (!name) nameInput.focus();
        else if (!rating) {
          const firstRating = feedbackForm.querySelector('input[name="rating"]');
          if (firstRating) firstRating.focus();
        } else wordsInput.focus();
        return;
      }

      if (missingEmail) {
        showFormStatus("error", "validationMissingEmail");
        emailInput.focus();
        return;
      }

      if (invalidEmail) {
        showFormStatus("error", "validationInvalidEmail");
        emailInput.focus();
        return;
      }

      try {
        const mode = await submitFeedback({
          name: name,
          email: email,
          rating: Number(rating),
          words: words,
          language: currentLang
        });

        if (mode === "direct") {
          showFormStatus("success", "thankYouDirect");
          feedbackForm.reset();
        } else {
          showFormStatus("success", "thankYouMailto");
        }
      } catch (err) {
        showFormStatus("error", "sendError");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    initCvLinks();
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    initScrollSpy();
    initParticles();
    initMotion();
    initFeedbackForm();

    themeToggleBtn.addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    langToggleBtn.addEventListener("click", function () {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });

    menuToggleBtn.addEventListener("click", function () {
      setMenuOpen(!primaryNav.classList.contains("is-open"));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggleBtn.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !menuToggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* Scroll progress bar + staggered reveal delays */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var ticking = false;
  function update() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = "scaleX(" + p + ")";
    ticking = false;
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();

  if (reduce) return;

  document.querySelectorAll(".reveal").forEach(function (el) {
    var parent = el.parentElement;
    if (!parent) return;
    var sibs = Array.prototype.filter.call(parent.children, function (c) {
      return c.classList && c.classList.contains("reveal");
    });
    var i = sibs.indexOf(el);
    if (i > 0) {
      el.style.setProperty("--reveal-delay", Math.min(i, 6) * 70 + "ms");
    }
  });
})();
