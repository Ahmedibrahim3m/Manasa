export type CourseInfo = {
  id: number;
  title: string;
  grade: string;
  category: string;
  lessons: number;
  duration: string;
  description: string;
  image: string;
  topics: string[];
};
export const courseCatalog: CourseInfo[] = [
 {id:1,title:"أساسيات الكيمياء",grade:"الصف الأول الثانوي",category:"foundations",lessons:12,duration:"8 ساعات",description:"ابدأ صح وافهم أساسيات المادة والذرة والروابط.",image:"/images/course-covers/foundations.webp",topics:["مقدمة في الكيمياء","تركيب الذرة","الجدول الدوري","الروابط الكيميائية","المعادلات الكيميائية","الحسابات الكيميائية"]},
 {id:2,title:"الكيمياء العضوية",grade:"الصف الثالث الثانوي",category:"organic",lessons:18,duration:"14 ساعة",description:"شرح مبسط للتفاعلات العضوية مع تدريبات شاملة.",image:"/images/course-covers/organic.webp",topics:["مقدمة العضوية","الهيدروكربونات","الألكانات","الألكينات","الألكاينات","المجموعات الوظيفية"]},
 {id:3,title:"الاتزان الكيميائي",grade:"الصف الثالث الثانوي",category:"advanced",lessons:10,duration:"7 ساعات",description:"افهم القوانين وخطوات الحل بدل الحفظ فقط.",image:"/images/course-covers/equilibrium.webp",topics:["مفهوم الاتزان","ثابت الاتزان","العوامل المؤثرة","اتزان الأحماض والقواعد"]},
 {id:4,title:"التحليل الكيميائي",grade:"الصف الثاني الثانوي",category:"foundations",lessons:14,duration:"9 ساعات",description:"تدريبات على المسائل والتحليل خطوة بخطوة.",image:"/images/course-covers/analytical.webp",topics:["التحليل النوعي","التحليل الكمي","المحاليل","المعايرة","حسابات التركيز"]},
 {id:5,title:"الكهربية الكيميائية",grade:"الصف الثالث الثانوي",category:"advanced",lessons:11,duration:"8 ساعات",description:"الخلايا الكهربية والأكسدة والاختزال بطريقة سهلة.",image:"/images/course-covers/electrochemistry.webp",topics:["الأكسدة والاختزال","الخلايا الجلفانية","جهد الخلية","التحليل الكهربي"]},
 {id:6,title:"مراجعة ليلة الامتحان",grade:"كل الصفوف",category:"revision",lessons:6,duration:"4 ساعات",description:"أهم الأفكار والأسئلة في مراجعة مركزة.",image:"/images/course-covers/revision.webp",topics:["مراجعة شاملة","أفكار المسائل","أهم القوانين","حل نماذج امتحانات"]}
];
