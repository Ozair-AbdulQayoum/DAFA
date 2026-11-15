import React, { useEffect, useState } from "react";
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

// =========================================================
// STORIES DETAILS DATA
// =========================================================

const storiesDetailsData = [
  {
    id: 1,
    slug: "a-safer-future-for-a-rural-community",
    category: "Community Impact",
    title: "A Safer Future for a Rural Community",
    subtitle:
      "How humanitarian mine action is helping families reclaim their land and build a safer future.",
    heroImage: "/images/stories/story-1.jpg",
    location: "Kabul, Afghanistan",
    date: "June 2026",
    author: "DAFA Communications Team",
    introduction:
      "For many communities across Afghanistan, land that should provide food, shelter, and opportunity can also carry the hidden danger of explosive remnants of war. Through humanitarian demining and community engagement, DAFA works to make these areas safer for the people who depend on them.",
    gallery: [
      "/images/stories/story-1.jpg",
      "/images/stories/story-1-2.jpg",
      "/images/stories/story-1-3.jpg",
    ],
    story: [
      {
        heading: "Living with uncertainty",
        paragraphs: [
          "For years, families in this community had to carefully consider where they could walk, work, and allow their children to play.",
          "This uncertainty affected more than physical safety. It also limited economic opportunities and prevented families from fully using the land around their homes.",
        ],
      },
      {
        heading: "The work of making land safe",
        paragraphs: [
          "DAFA's humanitarian demining teams conducted careful survey and clearance activities in areas identified as potentially contaminated.",
          "Trained teams followed established safety procedures to locate and remove explosive hazards while working closely with local communities.",
        ],
      },
      {
        heading: "A community looking forward",
        paragraphs: [
          "Once land is confirmed safe, families can begin using it with greater confidence.",
          "For DAFA, every cleared area represents more than a completed operation. It represents an opportunity for people to live, work, and grow without the constant fear of hidden explosive hazards.",
        ],
      },
    ],
    quote: {
      text: "Safe land gives our community the confidence to look toward the future.",
      author: "Community Member",
      role: "Local Community",
    },
    impact: [
      "Safer access to community land",
      "Reduced risk from explosive hazards",
      "Improved community confidence",
      "Greater opportunities for local families",
    ],
  },
  {
    id: 2,
    slug: "clearing-the-path-to-a-better-life",
    category: "Mine Clearance",
    title: "Clearing the Path to a Better Life",
    subtitle:
      "A story of dedicated mine clearance teams working to make everyday journeys safer.",
    heroImage: "/images/stories/story-2.jpg",
    location: "Nangarhar, Afghanistan",
    date: "May 2026",
    author: "DAFA Communications Team",
    introduction:
      "Mine contamination can affect the simple routines of everyday life. Roads, fields, paths, and open spaces can become dangerous when explosive hazards are present.",
    gallery: [
      "/images/stories/story-2.jpg",
      "/images/stories/story-2-2.jpg",
      "/images/stories/story-2-3.jpg",
    ],
    story: [
      {
        heading: "A dangerous journey",
        paragraphs: [
          "For community members, travelling through contaminated areas can mean taking longer routes or avoiding important parts of their community altogether.",
          "These restrictions can affect education, farming, healthcare, and access to essential services.",
        ],
      },
      {
        heading: "Careful clearance",
        paragraphs: [
          "DAFA teams work systematically to identify hazardous areas and safely clear confirmed threats.",
          "Every operation requires planning, technical expertise, teamwork, and a strong commitment to safety.",
        ],
      },
      {
        heading: "Opening new possibilities",
        paragraphs: [
          "When dangerous areas are cleared, communities can reconnect with important places and activities.",
          "The result is a safer environment where families can move with greater confidence.",
        ],
      },
    ],
    quote: {
      text: "The work of clearing these areas gives people confidence to move forward.",
      author: "Community Representative",
      role: "Nangarhar",
    },
    impact: [
      "Safer community movement",
      "Reduced exposure to explosive hazards",
      "Improved access to essential areas",
      "Greater community confidence",
    ],
  },
  {
    id: 3,
    slug: "returning-safe-land-to-families",
    category: "Community",
    title: "Returning Safe Land to Families",
    subtitle:
      "When land becomes safe again, families can use it to create new opportunities.",
    heroImage: "/images/stories/story-3.jpg",
    location: "Kandahar, Afghanistan",
    date: "April 2026",
    author: "DAFA Communications Team",
    introduction:
      "Land plays an important role in the lives of communities. When contamination prevents families from safely accessing their land, the consequences can last for years.",
    gallery: [
      "/images/stories/story-3.jpg",
      "/images/stories/story-3-2.jpg",
      "/images/stories/story-3-3.jpg",
    ],
    story: [
      {
        heading: "Land and livelihoods",
        paragraphs: [
          "Many families depend on land for agriculture, housing, and other daily activities.",
          "For affected communities, clearance is an important step toward restoring access and opportunity.",
        ],
      },
      {
        heading: "Restoring confidence",
        paragraphs: [
          "DAFA's teams work to identify and clear contaminated areas while maintaining close communication with the communities they serve.",
          "This work helps families understand where risks exist and where land has been safely released.",
        ],
      },
      {
        heading: "Building a better future",
        paragraphs: [
          "Safe land can support agriculture, community development, and family livelihoods.",
          "By helping communities access land safely, humanitarian mine action contributes to longer-term recovery and resilience.",
        ],
      },
    ],
    quote: {
      text: "Having safe land means our families can think about tomorrow instead of worrying about danger.",
      author: "Local Resident",
      role: "Kandahar",
    },
    impact: [
      "Land returned for safe use",
      "Improved livelihood opportunities",
      "Safer agricultural activities",
      "Stronger community resilience",
    ],
  },
  {
    id: 4,
    slug: "living-without-the-fear-of-mines",
    category: "Human Impact",
    title: "Living Without the Fear of Mines",
    subtitle:
      "Creating safer environments where families can live, work, and raise their children with greater confidence.",
    heroImage: "/images/stories/story-4.jpg",
    location: "Herat, Afghanistan",
    date: "March 2026",
    author: "DAFA Communications Team",
    introduction:
      "The impact of mines and explosive remnants of war extends beyond physical injuries. The fear of hidden hazards can influence how families live their daily lives.",
    gallery: [
      "/images/stories/story-4.jpg",
      "/images/stories/story-4-2.jpg",
      "/images/stories/story-4-3.jpg",
    ],
    story: [
      {
        heading: "The hidden danger",
        paragraphs: [
          "Explosive hazards may remain hidden for many years after conflict has ended.",
          "This creates uncertainty for families and can restrict normal community activities.",
        ],
      },
      {
        heading: "Protecting communities",
        paragraphs: [
          "DAFA's mine action activities help identify risks and support the safe clearance of contaminated areas.",
          "Community awareness and education also play an important role in helping people recognize and avoid potential hazards.",
        ],
      },
      {
        heading: "A safer everyday life",
        paragraphs: [
          "Reducing explosive hazards allows communities to move forward with greater confidence.",
          "For families, safety means being able to focus on education, work, family life, and the future.",
        ],
      },
    ],
    quote: {
      text: "Safety allows families to live their daily lives with greater peace of mind.",
      author: "Community Member",
      role: "Herat",
    },
    impact: [
      "Greater community safety",
      "Improved awareness of explosive hazards",
      "Reduced exposure to risk",
      "More confident daily life",
    ],
  },
  {
    id: 5,
    slug: "teaching-communities-to-stay-safe",
    category: "Education",
    title: "Teaching Communities to Stay Safe",
    subtitle:
      "Mine risk education gives communities the knowledge they need to recognize danger and make safer decisions.",
    heroImage: "/images/stories/story-5.jpg",
    location: "Bamyan, Afghanistan",
    date: "February 2026",
    author: "DAFA Communications Team",
    introduction:
      "Education is a critical part of humanitarian mine action. Helping people understand explosive hazards can reduce the risk of accidents and save lives.",
    gallery: [
      "/images/stories/story-5.jpg",
      "/images/stories/story-5-2.jpg",
      "/images/stories/story-5-3.jpg",
    ],
    story: [
      {
        heading: "Knowledge can save lives",
        paragraphs: [
          "Children and adults may encounter dangerous objects without knowing what they are or how to respond.",
          "Mine risk education provides practical information about recognizing suspicious objects and understanding safer behaviour.",
        ],
      },
      {
        heading: "Working with communities",
        paragraphs: [
          "DAFA engages with communities to share safety messages and encourage people to report suspected explosive hazards.",
          "These activities are designed to make safety information understandable and relevant to everyday situations.",
        ],
      },
      {
        heading: "Creating safer generations",
        paragraphs: [
          "When children and families understand the risks, they are better prepared to make safer choices.",
          "Education remains an important part of creating resilient communities and reducing the impact of explosive hazards.",
        ],
      },
    ],
    quote: {
      text: "Knowing what to do when we see something dangerous can protect our families.",
      author: "Community Participant",
      role: "Bamyan",
    },
    impact: [
      "Improved mine risk awareness",
      "Safer behaviour among communities",
      "Better understanding of explosive hazards",
      "Stronger community resilience",
    ],
  },
];

// =========================================================
// STORIES DETAILS COMPONENT
// =========================================================

export default function StoriesDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const story = storiesDetailsData.find((item) => item.slug === slug);

  const [currentImage, setCurrentImage] = useState(0);

  const gallery = story
    ? story.gallery?.length
      ? story.gallery
      : story.heroImage
        ? [story.heroImage]
        : []
    : [];

  // Redirect when story does not exist
  useEffect(() => {
    if (!story) {
      navigate("/resources/stories", { replace: true });
    }
  }, [story, navigate]);

  // Reset slider when story changes
  useEffect(() => {
    setCurrentImage(0);
  }, [slug]);

  // Auto image slider
  useEffect(() => {
    if (gallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [gallery.length]);

  if (!story) return null;

  const previousImage = () => {
    setCurrentImage(
      (previous) => (previous - 1 + gallery.length) % gallery.length,
    );
  };

  const nextImage = () => {
    setCurrentImage((previous) => (previous + 1) % gallery.length);
  };

  return (
    <main className="bg-white">
      {/* =====================================================
          HERO
      ===================================================== */}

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
            {story.category}
          </span>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {story.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
            {story.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#F97316]" />
              {story.location}
            </span>

            <span className="hidden h-4 w-px bg-white/20 sm:block" />

            <span className="flex items-center gap-2">
              <FaCalendarAlt className="text-[#F97316]" />
              {story.date}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          STORY CONTENT
      ===================================================== */}

      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Back Button */}

          <button
            type="button"
            onClick={() => navigate("/resources/stories")}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D2E] transition hover:text-[#F97316]"
          >
            <FaArrowLeft />
            Back to Stories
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
                    alt={`${story.title} - image ${currentImage + 1}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-14">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0] sm:text-sm">
                    {story.category}
                  </span>

                  <h2 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                    {story.title}
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                    {story.subtitle}
                  </p>
                </div>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={previousImage}
                      aria-label="Previous image"
                      className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50"
                    >
                      <FaArrowLeft />
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50"
                    >
                      <FaArrowRight />
                    </button>

                    <div className="absolute bottom-7 right-7 flex gap-2 sm:right-10">
                      {gallery.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setCurrentImage(index)}
                          aria-label={`Show image ${index + 1}`}
                          aria-current={
                            currentImage === index ? "true" : undefined
                          }
                          className={`h-2 rounded-full transition-all duration-300 ${
                            currentImage === index
                              ? "w-8 bg-white"
                              : "w-2 bg-white/50"
                          }`}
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
                <FaUser className="text-[#0F8A63]" />
                {story.author}
              </span>

              <span className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#F97316]" />
                {story.date}
              </span>
            </div>

            {/* Introduction */}

            <p className="text-xl font-medium leading-9 text-[#334155] sm:text-2xl">
              {story.introduction}
            </p>

            {/* Location & Date */}

            <div className="mt-8 flex flex-wrap gap-6 border-y border-slate-200 py-6">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#F97316]" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 font-semibold text-[#0F172A]">
                    {story.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-[#F97316]" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Published
                  </p>
                  <p className="mt-1 font-semibold text-[#0F172A]">
                    {story.date}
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
                  key={section.heading}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="mb-5 flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EF] font-bold text-[#0F8A63]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="pt-1 text-2xl font-bold text-[#0B3D2E] sm:text-3xl">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="space-y-5 pl-0 sm:pl-14">
                    {section.paragraphs?.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="text-base leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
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
                  "{story.quote.text}"
                </blockquote>

                <div className="mt-7 border-t border-white/20 pt-5">
                  <p className="font-bold text-[#A7F3D0]">
                    {story.quote.author}
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    {story.quote.role}
                  </p>
                </div>
              </div>
            )}

            {/* =================================================
                IMPACT
            ================================================= */}

            {story.impact?.length > 0 && (
              <section className="mt-16">
                <span className="text-sm font-bold uppercase tracking-[0.15em] text-[#0F8A63]">
                  The Difference
                </span>

                <h2 className="mt-3 text-3xl font-extrabold text-[#0B3D2E]">
                  Positive Community Impact
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                  Humanitarian mine action contributes to safer communities and
                  creates opportunities for people to move forward.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {story.impact.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F7FBF8] p-5 transition hover:border-[#0F8A63]/40 hover:shadow-md"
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
                className="group inline-flex items-center gap-3 rounded-xl bg-[#0B3D2E] px-6 py-3.5 font-semibold text-white transition hover:bg-[#0F8A63]"
              >
                <FaArrowLeft />
                Back to All Stories
                <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
