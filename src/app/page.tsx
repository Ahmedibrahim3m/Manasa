
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import SiteControls from "./SiteControls";
import {
  Atom,
  FlaskConical,
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  ClipboardCheck,
  CheckCircle2,
  Trophy,
  Users,
  GraduationCap,
  Star,
  Menu,
  X,
  Clock3,
  Sparkles,
  Microscope,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  Zap,
} from "lucide-react";


const egyptLocations: Record<string,string[]> = {
  "القاهرة":["مدينة نصر","مصر الجديدة","المعادي","حلوان","شبرا","وسط البلد","التجمع الخامس","عين شمس","المطرية","المرج","السلام","الزيتون","حدائق القبة"],
  "الجيزة":["الدقي","المهندسين","العجوزة","فيصل","الهرم","إمبابة","أكتوبر","الشيخ زايد","البدرشين","العياط","أوسيم","كرداسة","منشأة القناطر"],
  "الإسكندرية":["شرق","وسط","غرب","المنتزه","الجمرك","العامرية","برج العرب","العجمي","محرم بك","سيدي جابر"],
  "الدقهلية":["المنصورة","طلخا","ميت غمر","دكرنس","أجا","السنبلاوين","شربين","بلقاس","منية النصر","تمي الأمديد"],
  "البحر الأحمر":["الغردقة","رأس غارب","سفاجا","القصير","مرسى علم","الشلاتين","حلايب"],
  "البحيرة":["دمنهور","كفر الدوار","رشيد","إدكو","أبو حمص","أبو المطامير","الدلنجات","حوش عيسى","إيتاي البارود","كوم حمادة","شبراخيت","النوبارية"],
  "الفيوم":["الفيوم","سنورس","إطسا","طامية","أبشواي","يوسف الصديق"],
  "الغربية":["طنطا","المحلة الكبرى","كفر الزيات","زفتى","السنطة","بسيون","قطور","سمنود"],
  "الإسماعيلية":["الإسماعيلية","فايد","القنطرة شرق","القنطرة غرب","التل الكبير","أبو صوير","القصاصين"],
  "المنوفية":["شبين الكوم","منوف","أشمون","الباجور","قويسنا","تلا","بركة السبع","الشهداء","سرس الليان"],
  "المنيا":["المنيا","ملوي","مغاغة","بني مزار","سمالوط","أبو قرقاص","دير مواس","مطاي","العدوة"],
  "القليوبية":["بنها","شبرا الخيمة","قليوب","القناطر الخيرية","الخانكة","كفر شكر","طوخ","شبين القناطر","العبور","الخصوص"],
  "الوادي الجديد":["الخارجة","الداخلة","الفرافرة","باريس","بلاط"],
  "السويس":["حي السويس","الأربعين","عتاقة","الجناين","فيصل"],
  "أسوان":["أسوان","دراو","كوم أمبو","نصر النوبة","إدفو","أبو سمبل"],
  "أسيوط":["أسيوط","ديروط","القوصية","منفلوط","أبنوب","أبو تيج","الغنايم","ساحل سليم","البداري","صدفا"],
  "بني سويف":["بني سويف","الواسطى","ناصر","إهناسيا","ببا","سمسطا","الفشن"],
  "بورسعيد":["حي الشرق","حي العرب","حي المناخ","حي الضواحي","حي الزهور","حي الجنوب"],
  "دمياط":["دمياط","فارسكور","الزرقا","كفر سعد","كفر البطيخ","رأس البر","عزبة البرج"],
  "جنوب سيناء":["الطور","شرم الشيخ","دهب","نويبع","طابا","أبو رديس","أبو زنيمة","سانت كاترين"],
  "كفر الشيخ":["كفر الشيخ","دسوق","فوه","مطوبس","بلطيم","الحامول","بيلا","سيدي سالم","قلين","الرياض"],
  "مطروح":["مرسى مطروح","الحمام","العلمين","الضبعة","النجيلة","سيدي براني","السلوم","سيوة"],
  "الأقصر":["الأقصر","القرنة","إسنا","أرمنت","البياضية","الزينية","الطود"],
  "قنا":["قنا","نجع حمادي","دشنا","قفط","قوص","أبو تشت","فرشوط","نقادة"],
  "شمال سيناء":["العريش","بئر العبد","الشيخ زويد","رفح","الحسنة","نخل"],
  "سوهاج":["سوهاج","أخميم","جرجا","طهطا","المراغة","المنشأة","البلينا","دار السلام","ساقلتة","جهينة"],
  "الشرقية":["الزقازيق","العاشر من رمضان","بلبيس","منيا القمح","أبو حماد","فاقوس","ههيا","ديرب نجم","أبو كبير","الحسينية","الإبراهيمية","كفر صقر","أولاد صقر"]
};

type Course = {
  id: number;
  title: string;
  grade: string;
  category: string;
  lessons: number;
  duration: string;
  color: string;
  description: string;
  image: string;
};

const courses: Course[] = [
  {
    id: 1,
    title: "أساسيات الكيمياء",
    grade: "الصف الأول الثانوي",
    category: "foundations",
    lessons: 12,
    duration: "8 ساعات",
    color: "cyan",
    description: "ابدأ صح وافهم أساسيات المادة والذرة والروابط.",
    image: "/images/course-covers/foundations.webp",
  },
  {
    id: 2,
    title: "الكيمياء العضوية",
    grade: "الصف الثالث الثانوي",
    category: "organic",
    lessons: 18,
    duration: "14 ساعة",
    color: "purple",
    description: "شرح مبسط للتفاعلات العضوية مع تدريبات شاملة.",
    image: "/images/course-covers/organic.webp",
  },
  {
    id: 3,
    title: "الاتزان الكيميائي",
    grade: "الصف الثالث الثانوي",
    category: "advanced",
    lessons: 10,
    duration: "7 ساعات",
    color: "pink",
    description: "افهم القوانين وخطوات الحل بدل الحفظ فقط.",
    image: "/images/course-covers/equilibrium.webp",
  },
  {
    id: 4,
    title: "التحليل الكيميائي",
    grade: "الصف الثاني الثانوي",
    category: "foundations",
    lessons: 14,
    duration: "9 ساعات",
    color: "blue",
    description: "تدريبات على المسائل والتحليل خطوة بخطوة.",
    image: "/images/course-covers/analytical.webp",
  },
  {
    id: 5,
    title: "الكهربية الكيميائية",
    grade: "الصف الثالث الثانوي",
    category: "advanced",
    lessons: 11,
    duration: "8 ساعات",
    color: "green",
    description: "الخلايا الكهربية والأكسدة والاختزال بطريقة سهلة.",
    image: "/images/course-covers/electrochemistry.webp",
  },
  {
    id: 6,
    title: "مراجعة ليلة الامتحان",
    grade: "كل الصفوف",
    category: "revision",
    lessons: 6,
    duration: "4 ساعات",
    color: "orange",
    description: "أهم الأفكار والأسئلة في مراجعة مركزة.",
    image: "/images/course-covers/revision.webp",
  },
];



export default function HomePage() {
  const router = useRouter();
  const [filter, setFilter] = useState("all");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const filteredCourses = useMemo(
    () =>
      filter === "all"
        ? courses
        : courses.filter(
            (course) =>
              course.category === filter ||
              (filter === "third" &&
                course.grade.includes("الثالث"))
          ),
    [filter]
  );

  const visibleCourses = filteredCourses.length <= 3
    ? filteredCourses
    : [-1, 0, 1].map(offset => filteredCourses[(carouselIndex + offset + filteredCourses.length) % filteredCourses.length]);

  function openCourse(courseId: number) {
    router.push(`/login?next=${encodeURIComponent(`/courses/${courseId}`)}`);
  }

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-icon">
            <FlaskConical size={22} />
          </span>
          <span className="brand-word">
            Chemistry<span className="brand-blue">Pro</span>
          </span>
        </a>

        <nav
          className={
            mobileMenu
              ? "nav-links nav-open"
              : "nav-links"
          }
        >
          <a href="#home" onClick={() => setMobileMenu(false)}>
            الرئيسية
          </a>
          <a href="#courses" onClick={() => setMobileMenu(false)}>
            الكورسات
          </a>
          <a href="#about" onClick={() => setMobileMenu(false)}>
            عن المدرس
          </a>
          <a href="/login" onClick={() => setMobileMenu(false)}>
            تسجيل الدخول
          </a>
        </nav>

        <SiteControls />
        <div className="nav-actions">
          <a className="login-link" href="/login">
            تسجيل الدخول
          </a>
          <a className="btn btn-small" href="/register">
            إنشاء حساب طالب <ArrowLeft size={15} />
          </a>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="فتح القائمة"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" />
            منصة الكيمياء للثانوية العامة
            <Sparkles size={15} />
          </div>

          <h1>
            الكيمياء مش صعبة...
            <br />
            <span>لما تفهمها صح!</span>
          </h1>

          <p className="hero-subtitle">
            افهم الفكرة، أتقن الحل، وادخل الامتحان بثقة.
          </p>

          <p className="hero-description">
            شرح مبسط، تدريبات على كل درس، وامتحانات
            تفاعلية تساعدك تتابع مستواك خطوة بخطوة.
          </p>

          <div className="hero-buttons">
            <a className="btn" href="#courses">
              اكتشف الكورسات <ArrowLeft size={18} />
            </a>
            <a className="btn btn-ghost" href="/register">
              إنشاء حساب مجاني <ArrowLeft size={18} />
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <span>م</span>
              <span>س</span>
              <span>ع</span>
              <span>+</span>
            </div>
            <div>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill="currentColor"
                  />
                ))}
              </div>
              <small>رحلتك للتفوق تبدأ من هنا</small>
            </div>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="رسم توضيحي ثلاثي الأبعاد للكيمياء"
        >
          <div className="visual-grid" />
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />

          <div className="molecule molecule-one">
            <span />
            <i />
            <b />
            <em />
            <strong />
          </div>

          <div className="molecule molecule-two">
            <span />
            <i />
            <b />
            <em />
          </div>

          <div className="chem-card card-h2o">
            <small>MOLECULE</small>
            <strong>H₂O</strong>
            <span>Water</span>
          </div>

          <div className="chem-card card-atom">
            <Atom size={20} />
            <strong>01</strong>
            <span>Atomic structure</span>
          </div>

          <div className="flask-wrap">
            <div className="flask-glow" />
            <FlaskConical
              className="big-flask"
              strokeWidth={1.05}
            />
            <div className="liquid">
              <span />
              <i />
              <b />
              <em />
            </div>
            <div className="flask-neck" />
          </div>

          <div className="floating-symbol symbol-one">Na⁺</div>
          <div className="floating-symbol symbol-two">e⁻</div>
          <div className="floating-symbol symbol-three">H₂</div>

          <div className="visual-caption">
            <span className="caption-icon">
              <Zap size={17} />
            </span>
            <div>
              <strong>افهمها بطريقة مختلفة</strong>
              <small>Learn · Practice · Achieve</small>
            </div>
            <ArrowUpLeft size={18} />
          </div>
        </div>

        <div className="hero-bottom-line">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="stats section-wrap">
        <div className="stat-item">
          <span className="stat-icon"><GraduationCap /></span>
          <div>
            <strong>شرح منظم</strong>
            <small>من الأساسيات للاحتراف</small>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon"><ClipboardCheck /></span>
          <div>
            <strong>تدريبات مستمرة</strong>
            <small>اختبر فهمك بعد كل درس</small>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon"><Trophy /></span>
          <div>
            <strong>تابع تقدمك</strong>
            <small>اعرف نقاط قوتك</small>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon"><Users /></span>
          <div>
            <strong>تعلم معانا</strong>
            <small>خطوة بخطوة لحد هدفك</small>
          </div>
        </div>
      </section>

      <section
        className="section-wrap content-section"
        id="courses"
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="tiny-line" />
              اختار طريقك للتفوق
            </div>
            <h2>
              الكورسات <span>المميزة</span>
            </h2>
            <p>
              محتوى مرتب يساعدك تفهم كل نقطة وتتدرب عليها.
            </p>
          </div>
          <a className="text-link" href="/register">
            سجل وابدأ التعلم <ArrowLeft size={16} />
          </a>
        </div>

        <div className="filter-row">
          {[
            ["all", "كل الكورسات"],
            ["third", "الثانوية العامة"],
            ["foundations", "تأسيس"],
            ["advanced", "مستوى متقدم"],
            ["revision", "مراجعات"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={
                filter === key
                  ? "filter-chip active"
                  : "filter-chip"
              }
            >
              {label}
            </button>
          ))}
        </div>

        <div className="course-carousel" aria-label="استعراض الكورسات">
          {filteredCourses.length > 3 && <button className="course-carousel-arrow previous" type="button" aria-label="الكورس السابق" onClick={() => setCarouselIndex(i => (i - 1 + filteredCourses.length) % filteredCourses.length)}><ArrowLeft size={20}/></button>}
          <div className="course-carousel-track">
            {visibleCourses.map((course, slot) => (
              <article className={`course-card course-carousel-card ${filteredCourses.length > 3 ? `slot-${slot}` : "slot-center"}`} key={`${course.id}-${slot}`} role="link" tabIndex={0} onClick={() => openCourse(course.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openCourse(course.id);}}}>
                <div className="course-art course-cover">
                  <img src={course.image} alt={course.title} loading="lazy" />
                  <span className="course-number">{String(course.id).padStart(2,"0")}</span>
                  <span className="art-label"><Atom size={13} /> CHEMISTRY LAB</span>
                </div>
                <div className="course-body">
                  <div className="course-meta"><span className="grade-tag">{course.grade}</span><span className="course-lessons"><BookOpen size={13}/>{course.lessons} درس</span></div>
                  <h3>{course.title}</h3><p>{course.description}</p>
                  <div className="course-footer"><span><Clock3 size={14}/>{course.duration}</span><span className="course-open-arrow" aria-hidden="true"><ArrowLeft size={17}/></span></div>
                </div>
              </article>
            ))}
          </div>
          {filteredCourses.length > 3 && <button className="course-carousel-arrow next" type="button" aria-label="الكورس التالي" onClick={() => setCarouselIndex(i => (i + 1) % filteredCourses.length)}><ArrowLeft size={20}/></button>}
        </div>
        {filteredCourses.length > 3 && <div className="course-carousel-dots" aria-label="موضع الكورس">{filteredCourses.map((course,index)=><button key={course.id} type="button" aria-label={`عرض ${course.title}`} aria-current={index===carouselIndex?"true":undefined} className={index===carouselIndex?"active":""} onClick={()=>setCarouselIndex(index)}/>)}</div>}
      </section>

      <section
        className="section-wrap about-section"
        id="about"
      >
        <div className="about-visual">
          <div className="teacher-orb">
            <div className="teacher-initial">أ</div>
            <div className="teacher-ring ring-one" />
            <div className="teacher-ring ring-two" />
            <span className="teacher-badge">
              <FlaskConical size={18} />
            </span>
          </div>
          <div className="floating-note note-one">
            <Star size={15} fill="currentColor" />
            شرح واضح
          </div>
          <div className="floating-note note-two">
            <CheckCircle2 size={15} />
            متابعة مستمرة
          </div>
        </div>

        <div className="about-copy">
          <div className="eyebrow">
            <span className="tiny-line" />
            أستاذ أكرم معاك في الرحلة؟
          </div>

          <h2>
            مش مجرد شرح...
            <br />
            <span>دي رحلة تفوق</span>
          </h2>

          <p>
            هدفنا إنك تفهم الكيمياء وتعرف تفكر في السؤال،
            مش تحفظ الإجابة وخلاص. كل درس معمول عشان يقربك
            من هدفك.
          </p>

          <div className="about-points">
            <div>
              <span><Microscope /></span>
              <div>
                <strong>شرح مبسط ومنظم</strong>
                <small>
                  من الفكرة الأساسية لحد مستوى أسئلة الامتحان.
                </small>
              </div>
            </div>
            <div>
              <span><ClipboardCheck /></span>
              <div>
                <strong>تدريب بعد كل خطوة</strong>
                <small>
                  تأكد إنك فهمت قبل ما تنتقل للدرس اللي بعده.
                </small>
              </div>
            </div>
          </div>

          <a className="text-link" href="/register">
            ابدأ رحلتك دلوقتي <ArrowLeft size={16} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="section-wrap footer-main">
          <a className="brand" href="#home">
            <span className="brand-icon">
              <FlaskConical size={22} />
            </span>
            <span>
              Chemistry<span className="brand-blue">Pro</span>
            </span>
          </a>

          <p>افهم الكيمياء، اتدرب بذكاء، وحقق هدفك.</p>

          <div className="socials">
            <a href="https://www.facebook.com/share/1DSViCFivy/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={17} />
            </a>
            <a href="https://www.instagram.com/_modyibrahim_?knvt=MXQ1NWd5cTBncXB0" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={17} />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube size={17} />
            </a>
          </div>
        </div>

        <div className="section-wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} ChemistryPro
          </span>
          <div>
            <a href="#courses">الكورسات</a>
            <a href="/login">تسجيل الدخول</a>
            <a href="/register">إنشاء حساب</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
