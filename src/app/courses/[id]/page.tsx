"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import SiteControls from "../../SiteControls";
import { courseCatalog } from "@/lib/courses";
import { ArrowRight, BookOpen, Clock3, PlayCircle, Lock, FlaskConical } from "lucide-react";
type Video = { id: string; title: string; grade: string; description?: string; fileUrl: string; courseId?: number | null };
export default function CoursePage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const course = courseCatalog.find(c => c.id === id);
  const [videos, setVideos] = useState<Video[]>([]);
  const [authChecked, setAuthChecked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) {
          router.replace(`/login?next=${encodeURIComponent(`/courses/${id}`)}`);
          return;
        }
        const data = await response.json();
        if (!active) return;
        setAuthChecked(true);
        if (data.user?.role === "student" || data.user?.role === "admin") {
          const videoResponse = await fetch("/api/videos", { cache: "no-store" });
          if (videoResponse.ok && active) {
            const videoData = await videoResponse.json();
            setVideos(videoData.videos || []);
          }
        }
      } catch {
        router.replace(`/login?next=${encodeURIComponent(`/courses/${id}`)}`);
      } finally {
        if (active) setLoading(false);
      }
    }
    verifyAccess();
    return () => { active = false; };
  }, [id, router]);

  const courseVideos = useMemo(() => {
    const assigned = videos.filter(v => Number(v.courseId) === id);
    if (assigned.length) return assigned;
    return videos.filter(v => !v.courseId && (v.grade === course?.grade || (course?.grade === "كل الصفوف" && v.grade === "كل الصفوف")));
  }, [videos, id, course]);

  if (loading || !authChecked) return <main className="course-access-loading"><div className="access-spinner"/><p>جارٍ التحقق من تسجيل الدخول...</p></main>;
  if (!course) return <main className="course-detail-page"><p>الكورس غير موجود.</p><Link href="/">العودة للرئيسية</Link></main>;
  const lessons = courseVideos.length ? courseVideos.map(v => ({ id: v.id, title: v.title, available: true })) : course.topics.map((t, i) => ({ id: `soon-${course.id}-${i + 1}`, title: t, available: false }));

  return <main className="course-detail-page"><header className="course-detail-nav"><Link href="/" className="course-detail-brand"><span><FlaskConical /></span>ChemistryPro</Link><SiteControls /><Link href="/" className="back-home"><ArrowRight size={16} /> الرئيسية</Link></header><section className="course-detail-hero"><div className="course-detail-cover"><img src={course.image} alt={course.title} /><span>COURSE {String(course.id).padStart(2, "0")}</span></div><div className="course-detail-copy"><span className="course-detail-tag">{course.grade}</span><h1>{course.title}</h1><p>{course.description}</p><div className="course-detail-meta"><span><BookOpen /> {course.lessons} درس</span><span><Clock3 /> {course.duration}</span></div><span className="course-detail-cta course-unlocked"><Lock size={17} /> محتوى الكورس متاح لحسابك</span></div></section><section className="course-lessons-wrap"><div className="course-lessons-heading"><div><small>COURSE CONTENT</small><h2>محتوى الكورس</h2><p>كل درس له صفحة مستقلة، وحالة الفيديو تظهر بعد تسجيل الدخول.</p></div><span>{lessons.length} درس</span></div><div className="course-lesson-list">{lessons.map((lesson, index) => <Link key={lesson.id} href={`/lessons/${lesson.id}?course=${course.id}&title=${encodeURIComponent(lesson.title)}`} className="course-lesson-row"><span className="lesson-index">{String(index + 1).padStart(2, "0")}</span><div><b>{lesson.title}</b><small>{lesson.available ? "فيديو متاح" : "المحاضرة قيد التجهيز"}</small></div><span className={lesson.available ? "lesson-status available" : "lesson-status"}>{lesson.available ? <PlayCircle /> : <Lock />}{lesson.available ? "ابدأ" : "قريبًا"}</span></Link>)}</div></section></main>;
}
