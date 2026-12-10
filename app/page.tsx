
"use client";

import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Users,
  PlayCircle,
  Menu,
  X,
  ArrowRight,
  Star,
  CheckCircle2,
  MonitorPlay,
  FileText,
  Award,
  ShieldCheck,
  ChevronRight,
  type LucideIcon
} from "lucide-react";

const courses = [
  {
    tag: "HSC 2027",
    title: "HSC সম্পূর্ণ প্রস্তুতি কোর্স",
    desc: "বোর্ডভিত্তিক ক্লাস, পরীক্ষা ও নিয়মিত মূল্যায়ন।",
    price: "৳ ১,৯৯০",
    old: "৳ ২,৫০০",
    icon: "📚"
  },
  {
    tag: "SSC 2027",
    title: "SSC একাডেমিক মাস্টার কোর্স",
    desc: "বিষয়ভিত্তিক ভিডিও ক্লাস ও অধ্যায়ভিত্তিক পরীক্ষা।",
    price: "৳ ১,৪৯০",
    old: "৳ ১,৯৯০",
    icon: "🎓"
  },
  {
    tag: "FREE",
    title: "শিক্ষার্থীদের জন্য ফ্রি ক্লাস",
    desc: "নির্বাচিত বিষয় ও গুরুত্বপূর্ণ টপিকের উন্মুক্ত ক্লাস।",
    price: "ফ্রি",
    old: "",
    icon: "✨"
  }
];

const features: [LucideIcon, string, string][] = [
  [
    MonitorPlay,
    "লাইভ ক্লাস",
    "শিক্ষকের সঙ্গে সরাসরি ক্লাস ও প্রশ্নোত্তর।"
  ],
  [
    FileText,
    "নোট ও PDF",
    "প্রয়োজনীয় স্টাডি ম্যাটেরিয়াল এক জায়গায়।"
  ],
  [
    CheckCircle2,
    "অনলাইন পরীক্ষা",
    "কুইজ, মডেল টেস্ট ও তাৎক্ষণিক ফলাফল।"
  ],
  [
    Award,
    "সার্টিফিকেট",
    "কোর্স সম্পন্ন করে সার্টিফিকেট অর্জন।"
  ]
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <main>
      <div className="topbar">
        <div className="wrap topinner">
          <span>📞 শিক্ষার্থী সহায়তা: শীঘ্রই যুক্ত হবে</span>
          <span>শিখুন • অনুশীলন করুন • সফল হোন</span>
        </div>
      </div>

      <header className="header">
        <div className="wrap nav">
          <a className="brand" href="#">
            <span className="brandmark">
              <GraduationCap size={27} />
            </span>
            <span>
              <b>SHOPNOSHIRI</b>
              <small>ACADEMY</small>
            </span>
          </a>

          <button
            className="mobileMenu"
            onClick={() => setMenu(!menu)}
            aria-label="মেনু"
          >
            {menu ? <X /> : <Menu />}
          </button>

          <nav className={menu ? "navlinks show" : "navlinks"}>
            <a href="#home" onClick={() => setMenu(false)}>হোম</a>
            <a href="#courses" onClick={() => setMenu(false)}>কোর্সসমূহ</a>
            <a href="#features" onClick={() => setMenu(false)}>সুবিধাসমূহ</a>
            <a href="#about" onClick={() => setMenu(false)}>আমাদের সম্পর্কে</a>
            <a href="#contact" onClick={() => setMenu(false)}>যোগাযোগ</a>
          </nav>

          <div className="navactions">
            <button
              className="login"
              onClick={() =>
                setNotice("লগইন ও রেজিস্ট্রেশন ফিচার পরবর্তী ধাপে চালু করা হবে।")
              }
            >
              লগইন
            </button>
            <a className="primary small" href="#courses">
              কোর্স দেখুন <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wrap heroGrid">
          <div className="heroText">
            <div className="eyebrow">
              <span className="pulse"></span>
              আপনার শেখার নতুন ঠিকানা
            </div>

            <h1>
              স্বপ্ন দেখুন,
              <br />
              <em>শিখুন</em> এবং এগিয়ে যান।
            </h1>

            <p>
              মানসম্মত অনলাইন ক্লাস, অভিজ্ঞ শিক্ষকের দিকনির্দেশনা এবং
              নিয়মিত পরীক্ষার মাধ্যমে গড়ে তুলুন আপনার উজ্জ্বল ভবিষ্যৎ।
            </p>

            <div className="heroBtns">
              <a className="primary" href="#courses">
                কোর্স এক্সপ্লোর করুন <ArrowRight size={18} />
              </a>
              <a className="watch" href="#features">
                <PlayCircle size={21} /> কীভাবে কাজ করে
              </a>
            </div>

            <div className="trust">
              <div className="avatars">
                <i>শ</i>
                <i>অ</i>
                <i>ম</i>
              </div>
              <span>
                <b>শেখার যাত্রা শুরু করুন</b>
                <small>আপনার লক্ষ্য পূরণে পাশে আছি</small>
              </span>
            </div>
          </div>

          <div className="heroVisual">
            <div className="orb"></div>

            <div className="learningCard">
              <div className="cardTop">
                <span className="liveDot"></span>
                শেখার অভিজ্ঞতা
              </div>

              <div className="studyIllustration">
                <div className="book book1"></div>
                <div className="book book2"></div>
                <div className="cap">🎓</div>
                <div className="laptop">▶</div>
              </div>

              <div className="progressTitle">
                <b>আপনার শেখার অগ্রগতি</b>
                <span>চলমান</span>
              </div>

              <div className="progress">
                <i></i>
              </div>

              <div className="progressFoot">
                <span>নিয়মিত শিখুন</span>
                <b>চালিয়ে যান →</b>
              </div>
            </div>

            <div className="floatBadge badgeOne">
              <span>📖</span>
              <div>
                <b>স্মার্ট লার্নিং</b>
                <small>যেকোনো সময়</small>
              </div>
            </div>

            <div className="floatBadge badgeTwo">
              <span>🏆</span>
              <div>
                <b>লক্ষ্য অর্জন</b>
                <small>ধাপে ধাপে সফলতা</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap statsGrid">
          <div>
            <Users />
            <b>শিক্ষার্থী</b>
            <strong>শীঘ্রই</strong>
          </div>
          <div>
            <BookOpen />
            <b>কোর্স</b>
            <strong>শীঘ্রই</strong>
          </div>
          <div>
            <PlayCircle />
            <b>ভিডিও ক্লাস</b>
            <strong>শীঘ্রই</strong>
          </div>
          <div>
            <Star />
            <b>শেখার মান</b>
            <strong>সবার আগে</strong>
          </div>
        </div>
      </section>

      <section className="section" id="courses">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <div className="eyebrow">আমাদের কোর্স</div>
              <h2>
                আপনার লক্ষ্যের জন্য
                <br />
                <em>সঠিক কোর্সটি বেছে নিন</em>
              </h2>
            </div>

            <a href="#contact" className="textLink">
              সব কোর্স দেখুন <ChevronRight size={17} />
            </a>
          </div>

          <div className="courseGrid">
            {courses.map((c, i) => (
              <article className="course" key={c.title}>
                <div className={`courseArt art${i}`}>
                  <span>{c.icon}</span>
                  <label>{c.tag}</label>
                </div>

                <div className="courseBody">
                  <div className="courseMeta">
                    <span>● অনলাইন কোর্স</span>
                    <span>◷ নিজের সময়ে</span>
                  </div>

                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>

                  <div className="courseBottom">
                    <div>
                      <b>{c.price}</b>
                      <del>{c.old}</del>
                    </div>

                    <button
                      onClick={() =>
                        setNotice(
                          "কোর্স এনরোলমেন্ট ও পেমেন্ট সিস্টেম পরবর্তী ধাপে যুক্ত হবে।"
                        )
                      }
                      aria-label="কোর্স সম্পর্কে জানুন"
                    >
                      <ArrowRight />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featureSection" id="features">
        <div className="wrap">
          <div className="centerHead">
            <div className="eyebrow">কেন SHOPNOSHIRI ACADEMY?</div>
            <h2>
              এক প্ল্যাটফর্মে <em>সম্পূর্ণ শেখার অভিজ্ঞতা</em>
            </h2>
            <p>
              শেখা থেকে মূল্যায়ন—প্রতিটি ধাপে প্রযুক্তির সহজ ব্যবহার।
            </p>
          </div>

          <div className="featureGrid">
            {features.map(([Icon, title, desc]) => (
              <div className="feature" key={title}>
                <div className="featureIcon">
                  <Icon size={25} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="liveSection" id="about">
        <div className="wrap liveGrid">
          <div className="liveMock">
            <div className="liveScreen">
              <div className="screenTop">
                <span className="livePill">● LIVE CLASS</span>
                <span>•••</span>
              </div>

              <div className="teacherIcon">👨‍🏫</div>
              <div className="screenCaption">
                শিক্ষকের সঙ্গে সরাসরি শিখুন
              </div>
              <div className="screenControls">🎙️　📹　💬　⛶</div>
            </div>

            <div className="chatMock">
              <b>লাইভ প্রশ্নোত্তর</b>
              <p>
                <span>শিক্ষার্থী:</span> স্যার, বিষয়টি আরেকবার বুঝিয়ে বলবেন?
              </p>
              <p>
                <span>শিক্ষক:</span> অবশ্যই! চলুন আবার দেখি।
              </p>
              <div className="fakeInput">আপনার প্রশ্ন লিখুন...</div>
            </div>
          </div>

          <div>
            <div className="eyebrow">ইন্টারঅ্যাকটিভ লার্নিং</div>
            <h2>
              ক্লাসে থাকুন সক্রিয়,
              <br />
              <em>শিক্ষকের আরও কাছে</em>
            </h2>

            <p className="sectionPara">
              লাইভ ক্লাসে সরাসরি অংশগ্রহণ, কমেন্টের মাধ্যমে প্রশ্ন এবং
              শিক্ষক-শিক্ষার্থীর যোগাযোগ—সবকিছু একই প্ল্যাটফর্মে।
              একাধিক লাইভ ক্লাস পরিচালনার সুবিধাও পরিকল্পনায় রয়েছে।
            </p>

            <ul className="checkList">
              <li><CheckCircle2 /> লাইভ ক্লাস ও প্রশ্নোত্তর</li>
              <li><CheckCircle2 /> অ্যাডমিন নিয়ন্ত্রিত কমেন্ট মডারেশন</li>
              <li><CheckCircle2 /> একাধিক ক্লাস পরিচালনার সক্ষমতা</li>
              <li><CheckCircle2 /> ক্লাস রেকর্ডিংয়ের সুবিধা</li>
            </ul>

            <button
              className="primary"
              onClick={() =>
                setNotice("লাইভ ক্লাস মডিউল পরবর্তী ডেভেলপমেন্ট ধাপে যুক্ত হবে।")
              }
            >
              আরও জানুন <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap ctaInner">
          <div>
            <div className="eyebrow light">আজই শুরু হোক</div>
            <h2>
              আপনার স্বপ্নের পথে
              <br />
              প্রথম পদক্ষেপ নিন।
            </h2>
            <p>
              নতুন কিছু শেখার যাত্রায় SHOPNOSHIRI ACADEMY আপনার সঙ্গী।
            </p>
          </div>

          <a href="#courses" className="ctaBtn">
            কোর্স দেখুন <ArrowRight />
          </a>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap footerGrid">
          <div>
            <a className="brand footerBrand" href="#">
              <span className="brandmark">
                <GraduationCap size={27} />
              </span>
              <span>
                <b>SHOPNOSHIRI</b>
                <small>ACADEMY</small>
              </span>
            </a>

            <p>
              শিখুন, এগিয়ে যান। মানসম্মত শিক্ষাকে সবার কাছে পৌঁছে দেওয়ার
              প্রত্যয়ে।
            </p>
          </div>

          <div>
            <h4>দ্রুত লিংক</h4>
            <a href="#home">হোম</a>
            <a href="#courses">কোর্সসমূহ</a>
            <a href="#features">সুবিধাসমূহ</a>
          </div>

          <div>
            <h4>শিক্ষার্থী</h4>
            <a href="#courses">সকল কোর্স</a>
            <a href="#contact">সহায়তা</a>
            <a href="#contact">যোগাযোগ</a>
          </div>

          <div>
            <h4>যোগাযোগ</h4>
            <p>ইমেইল: শীঘ্রই যুক্ত হবে</p>
            <p>ফোন: শীঘ্রই যুক্ত হবে</p>
            <p>বাংলাদেশ</p>
          </div>
        </div>

        <div className="wrap copyright">
          © 2026 SHOPNOSHIRI ACADEMY. সর্বস্বত্ব সংরক্ষিত।
          <span>Made for learners 💙</span>
        </div>
      </footer>

      {notice && (
        <div className="toast" role="status">
          <ShieldCheck size={19} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>✕</button>
        </div>
      )}
    </main>
  );
}
