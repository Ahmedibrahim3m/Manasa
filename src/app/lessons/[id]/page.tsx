"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams,useSearchParams,useRouter} from "next/navigation";
import SiteControls from "../../SiteControls";
import {ArrowRight,FlaskConical,Lock,PlayCircle,Clock} from "lucide-react";
type Video={id:string;title:string;fileUrl:string;grade:string;description?:string};
export default function LessonPage(){
 const params=useParams();const search=useSearchParams();const router=useRouter();const id=String(params.id);const courseId=Number(search.get("course")||0);const title=search.get("title")||"المحاضرة";const [video,setVideo]=useState<Video|null>(null);const [loading,setLoading]=useState(false);const [signedIn,setSignedIn]=useState(false);
 useEffect(()=>{let alive=true;setLoading(true);async function check(){try{const auth=await fetch("/api/auth/me",{cache:"no-store"});if(!auth.ok){router.replace(`/login?next=${encodeURIComponent(`/lessons/${id}?course=${courseId}&title=${title}`)}`);return;}if(alive)setSignedIn(true);if(!id.startsWith("soon-")){const r=await fetch("/api/videos",{cache:"no-store"});if(r.ok){const d=await r.json();const v=(d.videos||[]).find((x:Video)=>x.id===id);if(alive)setVideo(v||null);}}}catch{router.replace(`/login?next=${encodeURIComponent(`/lessons/${id}?course=${courseId}`)}`);}finally{if(alive)setLoading(false);}}check();return()=>{alive=false}},[id,courseId,title,router]);
 if(loading||!signedIn)return <main className="course-access-loading"><div className="access-spinner"/><p>جارٍ التحقق من تسجيل الدخول...</p></main>;
 return <main className="lesson-page"><header className="lesson-nav"><Link href="/" className="lesson-brand"><span><FlaskConical/></span>ChemistryPro</Link><SiteControls/><Link href={`/courses/${courseId}`}><ArrowRight/> العودة للكورس</Link></header><section className="lesson-main"><div className="lesson-player">{video?<video controls playsInline preload="metadata" src={video.fileUrl} className="lesson-video"/>:<div className="lesson-coming"><div className="coming-icon">{id.startsWith("soon-")?<Clock/>:<Lock/>}</div><span>CHEMISTRYPRO LESSON</span><h1>Coming Soon</h1><p>{id.startsWith("soon-")?"المحاضرة دي لسه تحت التجهيز، وهتكون متاحة قريبًا.":"سجل الدخول أو تأكد من توفر المحاضرة في حسابك."}</p>{!id.startsWith("soon-")&&!signedIn&&<Link href="/login" className="lesson-cta">تسجيل الدخول</Link>}</div>}</div><div className="lesson-info"><small>LECTURE</small><h1>{video?.title||title}</h1><p>{video?.description||"محتوى المحاضرة سيتم إضافته قريبًا من خلال لوحة تحكم المدرس."}</p></div></section></main>
}
