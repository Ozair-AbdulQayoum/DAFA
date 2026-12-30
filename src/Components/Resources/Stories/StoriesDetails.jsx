import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaQuoteLeft,
  FaCheckCircle,
} from "react-icons/fa";

/* =========================================================
   LANGUAGE
========================================================= */

const getLanguage = () => {
  const language = (
    localStorage.getItem("language") ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase();

  if (language.startsWith("fa") || language === "dari") return "fa";
  if (language.startsWith("ps") || language === "pashto") return "ps";

  return "en";
};

/* =========================================================
   STORIES DETAILS DATA
   English, Dari and Pashto
========================================================= */

const storiesDetailsData = [
  {
    id: 1,
    slug: "a-safer-future-for-a-rural-community",

    category: {
      en: "Community Impact",
      fa: "تأثیر بر جامعه",
      ps: "پر ټولنه اغېز",
    },

    title: {
      en: "A Safer Future for a Rural Community",
      fa: "آینده‌ای امن‌تر برای یک جامعه روستایی",
      ps: "د یوې کلیوالي ټولنې لپاره خوندي راتلونکی",
    },

    subtitle: {
      en: "How humanitarian mine action is helping families reclaim their land and build a safer future.",
      fa: "چگونه فعالیت‌های بشردوستانه ماین‌پاکی به خانواده‌ها کمک می‌کند تا زمین‌های خود را دوباره به دست آورده و آینده‌ای امن‌تر بسازند.",
      ps: "د بشري ماین پاکۍ فعالیتونه څنګه له کورنیو سره مرسته کوي، ترڅو خپلې ځمکې بېرته ترلاسه او خوندي راتلونکی جوړ کړي.",
    },

    heroImage: "/images/stories/story-1.jpg",

    location: {
      en: "Kabul, Afghanistan",
      fa: "کابل، افغانستان",
      ps: "کابل، افغانستان",
    },

    date: {
      en: "June 2026",
      fa: "جون ۲۰۲۶",
      ps: "جون ۲۰۲۶",
    },

    author: {
      en: "DAFA Communications Team",
      fa: "تیم ارتباطات مؤسسه DAFA",
      ps: "د DAFA د اړیکو ټیم",
    },

    introduction: {
      en: "For many communities across Afghanistan, land that should provide food, shelter, and opportunity can also carry the hidden danger of explosive remnants of war. Through humanitarian demining and community engagement, DAFA works to make these areas safer for the people who depend on them.",
      fa: "برای بسیاری از جوامع در سراسر افغانستان، زمین‌هایی که باید منبع غذا، سرپناه و فرصت باشند، ممکن است خطر پنهان بقایای مواد انفجاری جنگ را نیز در خود داشته باشند. مؤسسه DAFA از طریق ماین‌پاکی بشردوستانه و همکاری با جوامع محلی تلاش می‌کند این مناطق را برای افرادی که به آن‌ها وابسته‌اند، امن‌تر سازد.",
      ps: "د افغانستان په ډېرو ټولنو کې هغه ځمکې چې باید د خوړو، سرپناه او فرصتونو سرچینه وي، د جګړې د چاودېدونکو توکو پاتې شونو پټ خطر هم لرلای شي. DAFA د بشري ماین پاکۍ او له سیمه‌ییزو ټولنو سره د همکارۍ له لارې هڅه کوي دا سیمې د هغو خلکو لپاره خوندي کړي چې پر دغو ځمکو تکیه لري.",
    },

    gallery: [
      "/images/stories/story-1.jpg",
      "/images/stories/story-1-2.jpg",
      "/images/stories/story-1-3.jpg",
    ],

    story: [
      {
        heading: {
          en: "Living with uncertainty",
          fa: "زندگی در شرایط نامطمئن",
          ps: "له ناڅرګندتیا سره ژوند",
        },
        paragraphs: {
          en: [
            "For years, families in this community had to carefully consider where they could walk, work, and allow their children to play.",
            "This uncertainty affected more than physical safety. It also limited economic opportunities and prevented families from fully using the land around their homes.",
          ],
          fa: [
            "برای سال‌ها، خانواده‌های این جامعه مجبور بودند با احتیاط تصمیم بگیرند که در کجا رفت‌وآمد کنند، کار کنند و به فرزندان خود اجازه بازی بدهند.",
            "این وضعیت نامطمئن تنها امنیت جسمی را تحت تأثیر قرار نمی‌داد، بلکه فرصت‌های اقتصادی را نیز محدود می‌کرد و مانع استفاده کامل خانواده‌ها از زمین‌های اطراف خانه‌هایشان می‌شد.",
          ],
          ps: [
            "د کلونو لپاره د دې ټولنې کورنۍ اړ وې چې په ډېر احتیاط پرېکړه وکړي چې چېرته تګ راتګ وکړي، کار وکړي او خپلو ماشومانو ته د لوبو اجازه ورکړي.",
            "دې ناڅرګندتیا یوازې فزیکي خوندیتوب نه اغېزمن کاوه، بلکې اقتصادي فرصتونه یې هم محدودول او کورنۍ یې د خپلو کورونو شاوخوا ځمکو له بشپړې ګټې اخیستنې محرومولې.",
          ],
        },
      },
      {
        heading: {
          en: "The work of making land safe",
          fa: "تلاش برای امن‌سازی زمین‌ها",
          ps: "د ځمکو د خوندي کولو هڅې",
        },
        paragraphs: {
          en: [
            "DAFA's humanitarian demining teams conducted careful survey and clearance activities in areas identified as potentially contaminated.",
            "Trained teams followed established safety procedures to locate and remove explosive hazards while working closely with local communities.",
          ],
          fa: [
            "تیم‌های ماین‌پاکی بشردوستانه DAFA در مناطقی که احتمال آلودگی آن‌ها وجود داشت، بررسی‌ها و عملیات پاک‌سازی را با دقت انجام دادند.",
            "تیم‌های آموزش‌دیده با رعایت طرزالعمل‌های ایمنی، خطرات انفجاری را شناسایی و برطرف کردند و در این روند با جوامع محلی همکاری نزدیک داشتند.",
          ],
          ps: [
            "د DAFA د بشري ماین پاکۍ ټیمونو په هغو سیمو کې چې د ککړتیا احتمال پکې موجود و، سروې او د پاکولو چارې په پاملرنې ترسره کړې.",
            "روزنه‌لرونکو ټیمونو د خوندیتوب له ټاکل شویو کړنلارو سره سم چاودېدونکي خطرونه وموندل او لرې کړل، او په دې بهیر کې یې له سیمه‌ییزو ټولنو سره نږدې همکاري وکړه.",
          ],
        },
      },
      {
        heading: {
          en: "A community looking forward",
          fa: "جامعه‌ای با امید به آینده",
          ps: "د راتلونکي په هیله یوه ټولنه",
        },
        paragraphs: {
          en: [
            "Once land is confirmed safe, families can begin using it with greater confidence.",
            "For DAFA, every cleared area represents more than a completed operation. It represents an opportunity for people to live, work, and grow without the constant fear of hidden explosive hazards.",
          ],
          fa: [
            "پس از تأیید مصونیت زمین، خانواده‌ها می‌توانند با اطمینان بیشتری از آن استفاده کنند.",
            "برای DAFA، هر منطقه پاک‌سازی‌شده تنها به معنای تکمیل یک عملیات نیست؛ بلکه فرصتی برای زندگی، کار و پیشرفت مردم بدون ترس همیشگی از خطرات انفجاری پنهان است.",
          ],
          ps: [
            "کله چې د ځمکې خوندیتوب تایید شي، کورنۍ کولای شي په ډاډه زړه ترې ګټه واخلي.",
            "د DAFA لپاره، هره پاکه شوې سیمه یوازې د یوه عملیاتو بشپړېدل نه دي؛ بلکې د خلکو لپاره یو فرصت دی چې د پټو چاودېدونکو خطرونو له دوامدارې وېرې پرته ژوند، کار او پرمختګ وکړي.",
          ],
        },
      },
    ],

    quote: {
      text: {
        en: "Safe land gives our community the confidence to look toward the future.",
        fa: "زمین امن به جامعه ما اطمینان می‌دهد تا با امید به آینده نگاه کنیم.",
        ps: "خوندي ځمکې زموږ ټولنې ته دا ډاډ ورکوي چې راتلونکي ته په هیله وګوري.",
      },
      author: {
        en: "Community Member",
        fa: "یکی از اعضای جامعه",
        ps: "د ټولنې یو غړی",
      },
      role: {
        en: "Local Community",
        fa: "جامعه محلی",
        ps: "سیمه‌ییزه ټولنه",
      },
    },

    impact: {
      en: [
        "Safer access to community land",
        "Reduced risk from explosive hazards",
        "Improved community confidence",
        "Greater opportunities for local families",
      ],
      fa: [
        "دسترسی امن‌تر به زمین‌های جامعه",
        "کاهش خطرات ناشی از مواد انفجاری",
        "افزایش اطمینان در میان اعضای جامعه",
        "فرصت‌های بیشتر برای خانواده‌های محلی",
      ],
      ps: [
        "د ټولنې ځمکو ته خوندي لاسرسی",
        "د چاودېدونکو توکو د خطر کمېدل",
        "د ټولنې د خلکو د ډاډ زیاتوالی",
        "د سیمه‌ییزو کورنیو لپاره ډېر فرصتونه",
      ],
    },
  },

  {
    id: 2,
    slug: "clearing-the-path-to-a-better-life",

    category: {
      en: "Mine Clearance",
      fa: "ماین‌پاکی",
      ps: "د ماینونو پاکول",
    },

    title: {
      en: "Clearing the Path to a Better Life",
      fa: "هموار ساختن راه برای زندگی بهتر",
      ps: "د غوره ژوند لپاره د لارې پاکول",
    },

    subtitle: {
      en: "A story of dedicated mine clearance teams working to make everyday journeys safer.",
      fa: "روایتی از تیم‌های متعهد ماین‌پاکی که برای امن‌تر ساختن رفت‌وآمد روزمره مردم تلاش می‌کنند.",
      ps: "د ماین پاکۍ د ژمنو ټیمونو کیسه چې د خلکو ورځني تګ راتګ خوندي کولو لپاره هڅې کوي.",
    },

    heroImage: "/images/stories/story-2.jpg",

    location: {
      en: "Nangarhar, Afghanistan",
      fa: "ننګرهار، افغانستان",
      ps: "ننګرهار، افغانستان",
    },

    date: {
      en: "May 2026",
      fa: "می ۲۰۲۶",
      ps: "می ۲۰۲۶",
    },

    author: {
      en: "DAFA Communications Team",
      fa: "تیم ارتباطات مؤسسه DAFA",
      ps: "د DAFA د اړیکو ټیم",
    },

    introduction: {
      en: "Mine contamination can affect the simple routines of everyday life. Roads, fields, paths, and open spaces can become dangerous when explosive hazards are present.",
      fa: "آلودگی ناشی از ماین‌ها می‌تواند فعالیت‌های ساده روزمره را تحت تأثیر قرار دهد. در صورت وجود مواد انفجاری، جاده‌ها، زمین‌های زراعتی، مسیرها و ساحات باز می‌توانند خطرناک شوند.",
      ps: "د ماینونو ککړتیا د ورځني ژوند پر ساده چارو اغېز کولای شي. د چاودېدونکو خطرونو د شتون په صورت کې سړکونه، کروندې، لارې او پرانیستې سیمې خطرناکې کېدای شي.",
    },

    gallery: [
      "/images/stories/story-2.jpg",
      "/images/stories/story-2-2.jpg",
      "/images/stories/story-2-3.jpg",
    ],

    story: [
      {
        heading: {
          en: "A dangerous journey",
          fa: "سفر پر فراز و نشیب",
          ps: "یو خطرناک سفر",
        },
        paragraphs: {
          en: [
            "For community members, travelling through contaminated areas can mean taking longer routes or avoiding important parts of their community altogether.",
            "These restrictions can affect education, farming, healthcare, and access to essential services.",
          ],
          fa: [
            "برای اعضای جامعه، عبور از مناطق آلوده ممکن است به معنای انتخاب مسیرهای طولانی‌تر یا دوری کامل از بخش‌های مهم محل زندگی‌شان باشد.",
            "این محدودیت‌ها می‌توانند بر آموزش، زراعت، خدمات صحی و دسترسی به خدمات ضروری تأثیر بگذارند.",
          ],
          ps: [
            "د ټولنې د خلکو لپاره له ککړو سیمو تېرېدل ښايي د اوږدو لارو غوره کولو یا د خپلې سیمې له مهمو برخو څخه په بشپړه توګه د ډډې کولو په معنا وي.",
            "دا محدودیتونه پر زده کړو، کرنې، روغتیايي خدمتونو او اړینو اسانتیاوو ته پر لاسرسي اغېز کولای شي.",
          ],
        },
      },
      {
        heading: {
          en: "Careful clearance",
          fa: "پاک‌سازی با دقت",
          ps: "په پاملرنې سره پاکول",
        },
        paragraphs: {
          en: [
            "DAFA teams work systematically to identify hazardous areas and safely clear confirmed threats.",
            "Every operation requires planning, technical expertise, teamwork, and a strong commitment to safety.",
          ],
          fa: [
            "تیم‌های DAFA به‌گونه منظم برای شناسایی مناطق خطرناک و پاک‌سازی مصون تهدیدهای تأییدشده تلاش می‌کنند.",
            "هر عملیات به برنامه‌ریزی، تخصص تخنیکی، کار گروهی و تعهد جدی به اصول ایمنی نیاز دارد.",
          ],
          ps: [
            "د DAFA ټیمونه په منظم ډول کار کوي، ترڅو خطرناکې سیمې وپېژني او تایید شوي ګواښونه په خوندي توګه پاک کړي.",
            "هر عملیات پلان جوړونې، تخنیکي پوهې، ډله‌ییز کار او خوندیتوب ته پیاوړې ژمنتیا ته اړتیا لري.",
          ],
        },
      },
      {
        heading: {
          en: "Opening new possibilities",
          fa: "فراهم ساختن فرصت‌های تازه",
          ps: "د نويو فرصتونو رامنځته کول",
        },
        paragraphs: {
          en: [
            "When dangerous areas are cleared, communities can reconnect with important places and activities.",
            "The result is a safer environment where families can move with greater confidence.",
          ],
          fa: [
            "با پاک‌سازی مناطق خطرناک، جوامع می‌توانند دوباره به مکان‌ها و فعالیت‌های مهم دسترسی پیدا کنند.",
            "نتیجه این کار ایجاد محیطی امن‌تر است که خانواده‌ها بتوانند با اطمینان بیشتری در آن رفت‌وآمد کنند.",
          ],
          ps: [
            "کله چې خطرناکې سیمې پاکې شي، ټولنې کولای شي بېرته مهمو ځایونو او فعالیتونو ته لاسرسی ومومي.",
            "پایله یې یو خوندي چاپېریال دی چې کورنۍ پکې په ډېر ډاډ سره تګ راتګ کولای شي.",
          ],
        },
      },
    ],

    quote: {
      text: {
        en: "The work of clearing these areas gives people confidence to move forward.",
        fa: "پاک‌سازی این مناطق به مردم اطمینان می‌دهد تا په وړاندې حرکت کنند.",
        ps: "د دغو سیمو پاکول خلکو ته ډاډ ورکوي چې خپل ژوند په ډاډه زړه پر مخ یوسي.",
      },
      author: {
        en: "Community Representative",
        fa: "نماینده جامعه",
        ps: "د ټولنې استازی",
      },
      role: {
        en: "Nangarhar",
        fa: "ننګرهار",
        ps: "ننګرهار",
      },
    },

    impact: {
      en: [
        "Safer community movement",
        "Reduced exposure to explosive hazards",
        "Improved access to essential areas",
        "Greater community confidence",
      ],
      fa: [
        "رفت‌وآمد امن‌تر در جامعه",
        "کاهش مواجهه با خطرات انفجاری",
        "دسترسی بهتر به مناطق ضروری",
        "افزایش اطمینان در جامعه",
      ],
      ps: [
        "په ټولنه کې خوندي تګ راتګ",
        "د چاودېدونکو خطرونو پر وړاندې د خلکو د مخامخ کېدو کمېدل",
        "مهمو سیمو ته ښه لاسرسی",
        "په ټولنه کې د ډاډ زیاتوالی",
      ],
    },
  },

  {
    id: 3,
    slug: "returning-safe-land-to-families",

    category: {
      en: "Community",
      fa: "جامعه",
      ps: "ټولنه",
    },

    title: {
      en: "Returning Safe Land to Families",
      fa: "بازگرداندن زمین‌های امن به خانواده‌ها",
      ps: "کورنيو ته د خوندي ځمکو بېرته سپارل",
    },

    subtitle: {
      en: "When land becomes safe again, families can use it to create new opportunities.",
      fa: "زمانی که زمین دوباره امن شود، خانواده‌ها می‌توانند از آن برای ایجاد فرصت‌های تازه استفاده کنند.",
      ps: "کله چې ځمکه بېرته خوندي شي، کورنۍ کولای شي د نویو فرصتونو د رامنځته کولو لپاره ترې ګټه واخلي.",
    },

    heroImage: "/images/stories/story-3.jpg",

    location: {
      en: "Kandahar, Afghanistan",
      fa: "قندهار، افغانستان",
      ps: "کندهار، افغانستان",
    },

    date: {
      en: "April 2026",
      fa: "اپریل ۲۰۲۶",
      ps: "اپرېل ۲۰۲۶",
    },

    author: {
      en: "DAFA Communications Team",
      fa: "تیم ارتباطات مؤسسه DAFA",
      ps: "د DAFA د اړیکو ټیم",
    },

    introduction: {
      en: "Land plays an important role in the lives of communities. When contamination prevents families from safely accessing their land, the consequences can last for years.",
      fa: "زمین نقش مهمی در زندگی جوامع دارد. زمانی که آلودگی مانع دسترسی امن خانواده‌ها به زمین‌هایشان شود، پیامدهای آن ممکن است سال‌ها ادامه یابد.",
      ps: "ځمکه د ټولنو په ژوند کې مهم رول لري. کله چې ککړتیا کورنۍ د خپلو ځمکو له خوندي لاسرسي څخه محرومې کړي، پایلې یې ښايي کلونه دوام وکړي.",
    },

    gallery: [
      "/images/stories/story-3.jpg",
      "/images/stories/story-3-2.jpg",
      "/images/stories/story-3-3.jpg",
    ],

    story: [
      {
        heading: {
          en: "Land and livelihoods",
          fa: "زمین و معیشت خانواده‌ها",
          ps: "ځمکه او د خلکو معیشت",
        },
        paragraphs: {
          en: [
            "Many families depend on land for agriculture, housing, and other daily activities.",
            "For affected communities, clearance is an important step toward restoring access and opportunity.",
          ],
          fa: [
            "بسیاری از خانواده‌ها برای زراعت، مسکن و سایر فعالیت‌های روزمره به زمین وابسته‌اند.",
            "برای جوامع آسیب‌دیده، پاک‌سازی زمین گام مهمی در جهت بازگرداندن دسترسی و فراهم‌سازی فرصت‌ها است.",
          ],
          ps: [
            "ډېرې کورنۍ د کرنې، استوګنې او نورو ورځنیو فعالیتونو لپاره پر ځمکه تکیه لري.",
            "د اغېزمنو ټولنو لپاره د ځمکو پاکول د لاسرسي او فرصتونو د بېرته برابرولو پر لور یو مهم ګام دی.",
          ],
        },
      },
      {
        heading: {
          en: "Restoring confidence",
          fa: "بازگرداندن اطمینان",
          ps: "د ډاډ بېرته رامنځته کول",
        },
        paragraphs: {
          en: [
            "DAFA's teams work to identify and clear contaminated areas while maintaining close communication with the communities they serve.",
            "This work helps families understand where risks exist and where land has been safely released.",
          ],
          fa: [
            "تیم‌های DAFA برای شناسایی و پاک‌سازی مناطق آلوده تلاش می‌کنند و در عین حال ارتباط نزدیک خود را با جوامع تحت پوشش حفظ می‌نمایند.",
            "این فعالیت‌ها به خانواده‌ها کمک می‌کند تا بدانند خطرات در کجا وجود دارند و کدام زمین‌ها پس از پاک‌سازی به‌گونه امن آزاد شده‌اند.",
          ],
          ps: [
            "د DAFA ټیمونه د ککړو سیمو د پېژندلو او پاکولو لپاره کار کوي او له هغو ټولنو سره نږدې اړیکې ساتي چې خدمتونه ورته وړاندې کوي.",
            "دا کار له کورنیو سره مرسته کوي چې د خطرونو ځایونه او هغه ځمکې وپېژني چې له خوندي پاکولو وروسته بېرته د کارونې لپاره سپارل شوې دي.",
          ],
        },
      },
      {
        heading: {
          en: "Building a better future",
          fa: "ساختن آینده‌ای بهتر",
          ps: "د غوره راتلونکي جوړول",
        },
        paragraphs: {
          en: [
            "Safe land can support agriculture, community development, and family livelihoods.",
            "By helping communities access land safely, humanitarian mine action contributes to longer-term recovery and resilience.",
          ],
          fa: [
            "زمین‌های امن می‌توانند از زراعت، توسعه جامعه و معیشت خانواده‌ها حمایت کنند.",
            "فعالیت‌های بشردوستانه ماین‌پاکی با فراهم‌سازی دسترسی امن جوامع به زمین، به روند بهبود و تاب‌آوری درازمدت کمک می‌کند.",
          ],
          ps: [
            "خوندي ځمکې د کرنې، ټولنیز پرمختګ او د کورنیو د معیشت ملاتړ کولای شي.",
            "د ټولنو لپاره ځمکو ته د خوندي لاسرسي په برابرولو سره، د بشري ماین پاکۍ فعالیتونه د اوږدمهاله بیارغونې او پیاوړتیا سره مرسته کوي.",
          ],
        },
      },
    ],

    quote: {
      text: {
        en: "Having safe land means our families can think about tomorrow instead of worrying about danger.",
        fa: "داشتن زمین امن به این معناست که خانواده‌های ما به جای نگرانی از خطر، می‌توانند به فردا فکر کنند.",
        ps: "د خوندي ځمکې لرل دا معنا لري چې زموږ کورنۍ د خطر پر ځای د خپل راتلونکي په اړه فکر کولای شي.",
      },
      author: {
        en: "Local Resident",
        fa: "یکی از باشندگان محل",
        ps: "د سیمې یو اوسېدونکی",
      },
      role: {
        en: "Kandahar",
        fa: "قندهار",
        ps: "کندهار",
      },
    },

    impact: {
      en: [
        "Land returned for safe use",
        "Improved livelihood opportunities",
        "Safer agricultural activities",
        "Stronger community resilience",
      ],
      fa: [
        "بازگرداندن زمین برای استفاده امن",
        "بهبود فرصت‌های معیشتی",
        "فعالیت‌های زراعتی امن‌تر",
        "افزایش تاب‌آوری جامعه",
      ],
      ps: [
        "د ځمکو بېرته خوندي کارونې ته سپارل",
        "د معیشت د فرصتونو ښه کېدل",
        "خوندي کرنیز فعالیتونه",
        "د ټولنې د پیاوړتیا زیاتوالی",
      ],
    },
  },

  {
    id: 4,
    slug: "living-without-the-fear-of-mines",

    category: {
      en: "Human Impact",
      fa: "تأثیر انسانی",
      ps: "پر انسانانو اغېز",
    },

    title: {
      en: "Living Without the Fear of Mines",
      fa: "زندگی بدون ترس از ماین‌ها",
      ps: "د ماینونو له وېرې پرته ژوند",
    },

    subtitle: {
      en: "Creating safer environments where families can live, work, and raise their children with greater confidence.",
      fa: "ایجاد محیط‌های امن‌تر تا خانواده‌ها بتوانند با اطمینان بیشتر زندگی کنند، کار نمایند و فرزندان خود را پرورش دهند.",
      ps: "د خوندي چاپېریالونو رامنځته کول، ترڅو کورنۍ په ډاډه زړه ژوند، کار او د خپلو ماشومانو روزنه وکړي.",
    },

    heroImage: "/images/stories/story-4.jpg",

    location: {
      en: "Herat, Afghanistan",
      fa: "هرات، افغانستان",
      ps: "هرات، افغانستان",
    },

    date: {
      en: "March 2026",
      fa: "مارچ ۲۰۲۶",
      ps: "مارچ ۲۰۲۶",
    },

    author: {
      en: "DAFA Communications Team",
      fa: "تیم ارتباطات مؤسسه DAFA",
      ps: "د DAFA د اړیکو ټیم",
    },

    introduction: {
      en: "The impact of mines and explosive remnants of war extends beyond physical injuries. The fear of hidden hazards can influence how families live their daily lives.",
      fa: "تأثیر ماین‌ها و بقایای مواد انفجاری جنگ فراتر از آسیب‌های جسمی است. ترس از خطرات پنهان می‌تواند بر شیوه زندگی روزمره خانواده‌ها تأثیر بگذارد.",
      ps: "د ماینونو او د جګړې د چاودېدونکو توکو پاتې شوني یوازې فزیکي زیانونه نه رامنځته کوي. د پټو خطرونو وېره د کورنیو پر ورځني ژوند هم اغېز کولای شي.",
    },

    gallery: [
      "/images/stories/story-4.jpg",
      "/images/stories/story-4-2.jpg",
      "/images/stories/story-4-3.jpg",
    ],

    story: [
      {
        heading: {
          en: "The hidden danger",
          fa: "خطر پنهان",
          ps: "پټ خطر",
        },
        paragraphs: {
          en: [
            "Explosive hazards may remain hidden for many years after conflict has ended.",
            "This creates uncertainty for families and can restrict normal community activities.",
          ],
          fa: [
            "خطرات انفجاری ممکن است سال‌ها پس از پایان درگیری‌ها همچنان پنهان باقی بمانند.",
            "این وضعیت برای خانواده‌ها نگرانی ایجاد می‌کند و می‌تواند فعالیت‌های عادی جامعه را محدود سازد.",
          ],
          ps: [
            "چاودېدونکي خطرونه ښايي د جګړو له پای ته رسېدو وروسته هم د ډېرو کلونو لپاره پټ پاتې شي.",
            "دا حالت د کورنیو لپاره ناڅرګندتیا رامنځته کوي او د ټولنې عادي فعالیتونه محدودولای شي.",
          ],
        },
      },
      {
        heading: {
          en: "Protecting communities",
          fa: "حفاظت از جوامع",
          ps: "د ټولنو ساتنه",
        },
        paragraphs: {
          en: [
            "DAFA's mine action activities help identify risks and support the safe clearance of contaminated areas.",
            "Community awareness and education also play an important role in helping people recognize and avoid potential hazards.",
          ],
          fa: [
            "فعالیت‌های ماین‌پاکی DAFA به شناسایی خطرات و پاک‌سازی مصون مناطق آلوده کمک می‌کند.",
            "آگاهی‌دهی و آموزش جوامع نیز نقش مهمی در کمک به مردم برای شناسایی و دوری از خطرات احتمالی دارد.",
          ],
          ps: [
            "د DAFA د ماین پاکۍ فعالیتونه د خطرونو په پېژندلو او د ککړو سیمو په خوندي پاکولو کې مرسته کوي.",
            "د ټولنو پوهاوی او زده کړه هم له خلکو سره د احتمالي خطرونو په پېژندلو او ترې په ډډه کولو کې مهم رول لري.",
          ],
        },
      },
      {
        heading: {
          en: "A safer everyday life",
          fa: "زندگی روزمره امن‌تر",
          ps: "خوندي ورځنی ژوند",
        },
        paragraphs: {
          en: [
            "Reducing explosive hazards allows communities to move forward with greater confidence.",
            "For families, safety means being able to focus on education, work, family life, and the future.",
          ],
          fa: [
            "کاهش خطرات انفجاری به جوامع اجازه می‌دهد با اطمینان بیشتری به سوی آینده حرکت کنند.",
            "برای خانواده‌ها، امنیت به معنای تمرکز بر آموزش، کار، زندگی خانوادگی و آینده است.",
          ],
          ps: [
            "د چاودېدونکو خطرونو کمېدل ټولنو ته دا زمینه برابروي چې په ډېر ډاډ سره خپل ژوند پر مخ یوسي.",
            "د کورنیو لپاره خوندیتوب دا معنا لري چې پر زده کړو، کار، کورني ژوند او راتلونکي تمرکز وکړای شي.",
          ],
        },
      },
    ],

    quote: {
      text: {
        en: "Safety allows families to live their daily lives with greater peace of mind.",
        fa: "امنیت به خانواده‌ها اجازه می‌دهد تا زندگی روزمره خود را با آرامش خاطر بیشتری سپری کنند.",
        ps: "خوندیتوب کورنیو ته دا زمینه برابروي چې خپل ورځنی ژوند په ډېر ډاډ او ارامۍ تېر کړي.",
      },
      author: {
        en: "Community Member",
        fa: "یکی از اعضای جامعه",
        ps: "د ټولنې یو غړی",
      },
      role: {
        en: "Herat",
        fa: "هرات",
        ps: "هرات",
      },
    },

    impact: {
      en: [
        "Greater community safety",
        "Improved awareness of explosive hazards",
        "Reduced exposure to risk",
        "More confident daily life",
      ],
      fa: [
        "افزایش امنیت جامعه",
        "آگاهی بهتر از خطرات مواد انفجاری",
        "کاهش مواجهه با خطر",
        "زندگی روزمره با اطمینان بیشتر",
      ],
      ps: [
        "د ټولنې د خوندیتوب زیاتوالی",
        "د چاودېدونکو خطرونو په اړه د پوهاوي ښه والی",
        "له خطر سره د مخامخ کېدو کمېدل",
        "په ډېر ډاډ سره ورځنی ژوند",
      ],
    },
  },

  {
    id: 5,
    slug: "teaching-communities-to-stay-safe",

    category: {
      en: "Education",
      fa: "آموزش",
      ps: "ښوونه او روزنه",
    },

    title: {
      en: "Teaching Communities to Stay Safe",
      fa: "آموزش جوامع برای حفظ مصونیت",
      ps: "د ټولنو د خوندیتوب لپاره زده کړې",
    },

    subtitle: {
      en: "Mine risk education gives communities the knowledge they need to recognize danger and make safer decisions.",
      fa: "آموزش خطرات ماین‌ها دانش لازم را در اختیار جوامع قرار می‌دهد تا خطرات را شناسایی کرده و تصمیم‌های امن‌تری بگیرند.",
      ps: "د ماینونو د خطرونو په اړه زده کړه ټولنو ته اړینه پوهه ورکوي، ترڅو خطرونه وپېژني او خوندي پرېکړې وکړي.",
    },

    heroImage: "/images/stories/story-5.jpg",

    location: {
      en: "Bamyan, Afghanistan",
      fa: "بامیان، افغانستان",
      ps: "بامیان، افغانستان",
    },

    date: {
      en: "February 2026",
      fa: "فبروری ۲۰۲۶",
      ps: "فبروري ۲۰۲۶",
    },

    author: {
      en: "DAFA Communications Team",
      fa: "تیم ارتباطات مؤسسه DAFA",
      ps: "د DAFA د اړیکو ټیم",
    },

    introduction: {
      en: "Education is a critical part of humanitarian mine action. Helping people understand explosive hazards can reduce the risk of accidents and save lives.",
      fa: "آموزش بخش اساسی فعالیت‌های بشردوستانه ماین‌پاکی است. کمک به مردم برای شناخت خطرات انفجاری می‌تواند خطر حوادث را کاهش داده و جان انسان‌ها را نجات دهد.",
      ps: "زده کړه د بشري ماین پاکۍ یوه مهمه برخه ده. له خلکو سره د چاودېدونکو خطرونو په پېژندلو کې مرسته کول د پېښو خطر کموي او د انسانانو ژوند ژغورلای شي.",
    },

    gallery: [
      "/images/stories/story-5.jpg",
      "/images/stories/story-5-2.jpg",
      "/images/stories/story-5-3.jpg",
    ],

    story: [
      {
        heading: {
          en: "Knowledge can save lives",
          fa: "دانش می‌تواند جان‌ها را نجات دهد",
          ps: "پوهه ژوند ژغورلای شي",
        },
        paragraphs: {
          en: [
            "Children and adults may encounter dangerous objects without knowing what they are or how to respond.",
            "Mine risk education provides practical information about recognizing suspicious objects and understanding safer behaviour.",
          ],
          fa: [
            "کودکان و بزرگسالان ممکن است با اشیای خطرناک روبه‌رو شوند، بدون آن‌که بدانند این اشیا چه هستند یا چگونه باید واکنش نشان دهند.",
            "آموزش خطرات ماین‌ها معلومات عملی درباره شناسایی اشیای مشکوک و رفتارهای ایمن‌تر فراهم می‌کند.",
          ],
          ps: [
            "ماشومان او لویان ښايي له خطرناکو توکو سره مخ شي، پرته له دې چې پوه شي دا څه دي او څنګه باید چلند ورسره وکړي.",
            "د ماینونو د خطرونو په اړه زده کړه د مشکوکو توکو د پېژندلو او د خوندي چلند په اړه عملي معلومات وړاندې کوي.",
          ],
        },
      },
      {
        heading: {
          en: "Working with communities",
          fa: "همکاری با جوامع",
          ps: "له ټولنو سره همکاري",
        },
        paragraphs: {
          en: [
            "DAFA engages with communities to share safety messages and encourage people to report suspected explosive hazards.",
            "These activities are designed to make safety information understandable and relevant to everyday situations.",
          ],
          fa: [
            "DAFA با جوامع محلی همکاری می‌کند تا پیام‌های ایمنی را به اشتراک گذاشته و مردم را تشویق نماید خطرات انفجاری مشکوک را گزارش دهند.",
            "این فعالیت‌ها به‌گونه‌ای طراحی شده‌اند که معلومات ایمنی برای مردم قابل فهم و مرتبط با شرایط روزمره باشد.",
          ],
          ps: [
            "DAFA له سیمه‌ییزو ټولنو سره همکاري کوي، ترڅو د خوندیتوب پیغامونه شریک کړي او خلک وهڅوي چې د مشکوکو چاودېدونکو خطرونو راپور ورکړي.",
            "دا فعالیتونه داسې طرحه شوي چې د خوندیتوب معلومات د خلکو لپاره د پوهېدو وړ او له ورځنیو حالاتو سره تړلي وي.",
          ],
        },
      },
      {
        heading: {
          en: "Creating safer generations",
          fa: "ایجاد نسل‌های امن‌تر",
          ps: "د خوندي نسلونو رامنځته کول",
        },
        paragraphs: {
          en: [
            "When children and families understand the risks, they are better prepared to make safer choices.",
            "Education remains an important part of creating resilient communities and reducing the impact of explosive hazards.",
          ],
          fa: [
            "زمانی که کودکان و خانواده‌ها خطرات را درک کنند، آمادگی بیشتری برای انتخاب رفتارهای امن‌تر خواهند داشت.",
            "آموزش همچنان بخش مهمی از ایجاد جوامع تاب‌آور و کاهش تأثیر خطرات انفجاری است.",
          ],
          ps: [
            "کله چې ماشومان او کورنۍ خطرونه وپېژني، د خوندي انتخابونو لپاره به ښه چمتو وي.",
            "زده کړه د پیاوړو ټولنو په جوړولو او د چاودېدونکو خطرونو د اغېزو په کمولو کې لا هم مهم رول لري.",
          ],
        },
      },
    ],

    quote: {
      text: {
        en: "Knowing what to do when we see something dangerous can protect our families.",
        fa: "دانستن این‌که هنگام دیدن یک شیء خطرناک چه باید کرد، می‌تواند از خانواده‌های ما محافظت کند.",
        ps: "پوهېدل چې د یوه خطرناک شي د لیدلو پر مهال باید څه وکړو، زموږ د کورنیو ساتنه کولای شي.",
      },
      author: {
        en: "Community Participant",
        fa: "یکی از اشتراک‌کنندگان جامعه",
        ps: "د ټولنې یو ګډونوال",
      },
      role: {
        en: "Bamyan",
        fa: "بامیان",
        ps: "بامیان",
      },
    },

    impact: {
      en: [
        "Improved mine risk awareness",
        "Safer behaviour among communities",
        "Better understanding of explosive hazards",
        "Stronger community resilience",
      ],
      fa: [
        "افزایش آگاهی درباره خطرات ماین‌ها",
        "رفتارهای امن‌تر در میان جوامع",
        "درک بهتر خطرات مواد انفجاری",
        "افزایش تاب‌آوری جوامع",
      ],
      ps: [
        "د ماینونو د خطرونو په اړه د پوهاوي زیاتوالی",
        "په ټولنو کې خوندي چلند",
        "د چاودېدونکو خطرونو ښه پېژندنه",
        "د ټولنو د پیاوړتیا زیاتوالی",
      ],
    },
  },
];

/* =========================================================
   PAGE TRANSLATIONS
========================================================= */

const pageTranslations = {
  en: {
    back: "Back to Stories",
    backAll: "Back to All Stories",
    location: "Location",
    published: "Published",
    previous: "Previous image",
    next: "Next image",
    showImage: "Show image",
    difference: "The Difference",
    impactTitle: "Positive Community Impact",
    impactDescription:
      "Humanitarian mine action contributes to safer communities and creates opportunities for people to move forward.",
    image: "image",
  },

  fa: {
    back: "بازگشت به داستان‌ها",
    backAll: "بازگشت به همه داستان‌ها",
    location: "موقعیت",
    published: "تاریخ نشر",
    previous: "تصویر قبلی",
    next: "تصویر بعدی",
    showImage: "نمایش تصویر",
    difference: "تغییر ایجادشده",
    impactTitle: "تأثیر مثبت بر جامعه",
    impactDescription:
      "فعالیت‌های بشردوستانه ماین‌پاکی به ایجاد جوامع امن‌تر کمک می‌کند و فرصت‌هایی برای پیشرفت مردم فراهم می‌سازد.",
    image: "تصویر",
  },

  ps: {
    back: "کیسو ته بېرته ستنېدل",
    backAll: "ټولو کیسو ته بېرته ستنېدل",
    location: "ځای",
    published: "د خپرېدو نېټه",
    previous: "مخکینی انځور",
    next: "راتلونکی انځور",
    showImage: "انځور ښکاره کړئ",
    difference: "رامنځته شوی بدلون",
    impactTitle: "پر ټولنه مثبت اغېز",
    impactDescription:
      "د بشري ماین پاکۍ فعالیتونه د خوندي ټولنو په رامنځته کولو کې مرسته کوي او خلکو ته د پرمختګ فرصتونه برابروي.",
    image: "انځور",
  },
};

/* =========================================================
   STORIES DETAILS COMPONENT
========================================================= */

export default function StoriesDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [language, setLanguage] = useState(getLanguage);
  const [currentImage, setCurrentImage] = useState(0);

  const isRTL = language !== "en";
  const content = pageTranslations[language];

  /* =====================================================
     LANGUAGE CHANGE LISTENERS
  ====================================================== */

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  /* =====================================================
     CURRENT STORY
  ====================================================== */

  const story = useMemo(
    () => storiesDetailsData.find((item) => item.slug === slug),
    [slug],
  );

  const gallery = useMemo(() => {
    if (!story) return [];

    if (story.gallery?.length > 0) {
      return story.gallery;
    }

    return story.heroImage ? [story.heroImage] : [];
  }, [story]);

  /* =====================================================
     TRANSLATION HELPER
  ====================================================== */

  const t = (value) => {
    if (typeof value === "string") return value;
    return value?.[language] || value?.en || "";
  };

  /* =====================================================
     REDIRECT IF STORY DOES NOT EXIST
  ====================================================== */

  useEffect(() => {
    if (!story) {
      navigate("/resources/stories", { replace: true });
    }
  }, [story, navigate]);

  /* =====================================================
     RESET SLIDER WHEN STORY CHANGES
  ====================================================== */

  useEffect(() => {
    setCurrentImage(0);
  }, [slug]);

  /* =====================================================
     AUTO IMAGE SLIDER
  ====================================================== */

  useEffect(() => {
    if (gallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [gallery.length, slug]);

  /* =====================================================
     SLIDER CONTROLS
  ====================================================== */

  const previousImage = () => {
    setCurrentImage(
      (previous) => (previous - 1 + gallery.length) % gallery.length,
    );
  };

  const nextImage = () => {
    setCurrentImage((previous) => (previous + 1) % gallery.length);
  };

  /* =====================================================
     SAFETY
  ====================================================== */

  if (!story) return null;

  return (
    <main dir={isRTL ? "rtl" : "ltr"} lang={language} className="bg-white">
      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#0B3D2E] text-white">
        <div className="absolute inset-0">
          <img
            src={story.heroImage || gallery[0]}
            alt=""
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-[#0B3D2E]/85" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center lg:py-32">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
            {t(story.category)}
          </span>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {t(story.title)}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
            {t(story.subtitle)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt className="shrink-0 text-[#F97316]" />
              {t(story.location)}
            </span>

            <span className="hidden h-4 w-px bg-white/20 sm:block" />

            <span className="flex items-center gap-2">
              <FaCalendarAlt className="shrink-0 text-[#F97316]" />
              {t(story.date)}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          STORY CONTENT
      ====================================================== */}

      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Back Button */}

          <button
            type="button"
            onClick={() => navigate("/resources/stories")}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D2E] transition hover:text-[#F97316]"
          >
            <FaArrowLeft className={isRTL ? "rotate-180" : ""} />
            {content.back}
          </button>

          {/* =================================================
              IMAGE SLIDER
          ================================================= */}

          {gallery.length > 0 && (
            <div className="relative overflow-hidden rounded-3xl bg-[#0B3D2E] shadow-xl">
              <div className="relative h-[380px] sm:h-[500px] lg:h-[650px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={gallery[currentImage]}
                    src={gallery[currentImage]}
                    alt={`${t(story.title)} - ${content.image} ${currentImage + 1}`}
                    initial={{
                      opacity: 0,
                      scale: 1.05,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Image Content */}

                <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 lg:p-14">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0] sm:text-sm">
                    {t(story.category)}
                  </span>

                  <h2 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                    {t(story.title)}
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                    {t(story.subtitle)}
                  </p>
                </div>

                {/* Slider Navigation */}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={previousImage}
                      aria-label={content.previous}
                      className={`
                        absolute top-1/2
                        flex h-11 w-11
                        -translate-y-1/2
                        items-center justify-center
                        rounded-full
                        bg-black/30
                        text-white
                        backdrop-blur-md
                        transition
                        hover:bg-black/50
                        ${isRTL ? "right-5" : "left-5"}
                      `}
                    >
                      <FaArrowLeft className={isRTL ? "rotate-180" : ""} />
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label={content.next}
                      className={`
                        absolute top-1/2
                        flex h-11 w-11
                        -translate-y-1/2
                        items-center justify-center
                        rounded-full
                        bg-black/30
                        text-white
                        backdrop-blur-md
                        transition
                        hover:bg-black/50
                        ${isRTL ? "left-5" : "right-5"}
                      `}
                    >
                      <FaArrowRight className={isRTL ? "rotate-180" : ""} />
                    </button>

                    {/* Indicators */}

                    <div
                      className={`
                        absolute bottom-7 flex gap-2
                        ${isRTL ? "left-7 sm:left-10" : "right-7 sm:right-10"}
                      `}
                    >
                      {gallery.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setCurrentImage(index)}
                          aria-label={`${content.showImage} ${index + 1}`}
                          aria-current={
                            currentImage === index ? "true" : undefined
                          }
                          className={`
                            h-2 rounded-full
                            transition-all duration-300
                            focus:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-[#F97316]
                            ${
                              currentImage === index
                                ? "w-8 bg-white"
                                : "w-2 bg-white/50"
                            }
                          `}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* =================================================
              STORY INFORMATION
          ================================================= */}

          <article className="mx-auto mt-16 max-w-4xl">
            {/* Author */}

            <div className="mb-8 flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <FaUser className="shrink-0 text-[#0F8A63]" />
                {t(story.author)}
              </span>

              <span className="flex items-center gap-2">
                <FaCalendarAlt className="shrink-0 text-[#F97316]" />
                {t(story.date)}
              </span>
            </div>

            {/* Introduction */}

            <p className="text-xl font-medium leading-9 text-[#334155] sm:text-2xl">
              {t(story.introduction)}
            </p>

            {/* Location & Date */}

            <div className="mt-8 flex flex-wrap gap-6 border-y border-slate-200 py-6">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="shrink-0 text-[#F97316]" />

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {content.location}
                  </p>

                  <p className="mt-1 font-semibold text-[#0F172A]">
                    {t(story.location)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaCalendarAlt className="shrink-0 text-[#F97316]" />

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {content.published}
                  </p>

                  <p className="mt-1 font-semibold text-[#0F172A]">
                    {t(story.date)}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                STORY SECTIONS
            ================================================= */}

            <div className="mt-14 space-y-12">
              {story.story?.map((section, index) => (
                <motion.section
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                >
                  <div className="mb-5 flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EF] font-bold text-[#0F8A63]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="pt-1 text-2xl font-bold text-[#0B3D2E] sm:text-3xl">
                      {t(section.heading)}
                    </h2>
                  </div>

                  <div className="space-y-5 ps-0 sm:ps-14">
                    {section.paragraphs[language].map(
                      (paragraph, paragraphIndex) => (
                        <p
                          key={paragraphIndex}
                          className="text-base leading-8 text-slate-600"
                        >
                          {paragraph}
                        </p>
                      ),
                    )}
                  </div>
                </motion.section>
              ))}
            </div>

            {/* =================================================
                QUOTE
            ================================================= */}

            {story.quote && (
              <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#0B3D2E] p-8 text-white sm:p-12">
                <FaQuoteLeft className="mb-6 text-3xl text-[#A7F3D0]" />

                <blockquote className="text-xl font-semibold leading-9 sm:text-2xl">
                  “{t(story.quote.text)}”
                </blockquote>

                <div className="mt-7 border-t border-white/20 pt-5">
                  <p className="font-bold text-[#A7F3D0]">
                    {t(story.quote.author)}
                  </p>

                  <p className="mt-1 text-sm text-white/60">
                    {t(story.quote.role)}
                  </p>
                </div>
              </div>
            )}

            {/* =================================================
                IMPACT
            ================================================= */}

            {story.impact?.[language]?.length > 0 && (
              <section className="mt-16">
                <span className="text-sm font-bold uppercase tracking-[0.15em] text-[#0F8A63]">
                  {content.difference}
                </span>

                <h2 className="mt-3 text-3xl font-extrabold text-[#0B3D2E]">
                  {content.impactTitle}
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                  {content.impactDescription}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {story.impact[language].map((item, index) => (
                    <div
                      key={index}
                      className="
                        flex items-start gap-3
                        rounded-2xl
                        border border-slate-200
                        bg-[#F7FBF8]
                        p-5
                        transition
                        hover:border-[#0F8A63]/40
                        hover:shadow-md
                      "
                    >
                      <FaCheckCircle className="mt-1 shrink-0 text-[#0F8A63]" />

                      <p className="font-medium leading-7 text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================
                BACK TO STORIES
            ================================================= */}

            <div className="mt-16 border-t border-slate-200 pt-8">
              <button
                type="button"
                onClick={() => navigate("/resources/stories")}
                className="
                  group inline-flex
                  items-center gap-3
                  rounded-xl
                  bg-[#0B3D2E]
                  px-6 py-3.5
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#0F8A63]
                "
              >
                <FaArrowLeft className={isRTL ? "rotate-180" : ""} />

                {content.backAll}

                <FaArrowRight
                  className={`
                    text-sm transition-transform
                    group-hover:translate-x-1
                    ${isRTL ? "rotate-180 group-hover:-translate-x-1" : ""}
                  `}
                />
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
