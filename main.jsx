import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Briefcase, Building2, CheckCircle2, ClipboardList, Eye, Handshake, Home, Lightbulb, Medal, MessageSquare, Route, Search, Sparkles, Users } from 'lucide-react';
import './style.css';

const brand = { orange:'#e34612', purpleDark:'#942e77', blueDark:'#00489a', orangeLight:'#eda032', purpleLight:'#9087af' };

const goals = [
  { id:'see', title:'להיחשף לאיך הדברים עובדים במקום אחר', icon: Eye, color: brand.blueDark },
  { id:'connect', title:'ליצור קשרים ורשתות בלתי פורמליות בארגון', icon: Handshake, color: brand.orangeLight },
  { id:'skills', title:'לפתח מיומנויות וכישורים מגוונים', icon: Sparkles, color:'#65a30d' },
  { id:'process', title:'לבחון את תהליכי העבודה שלך בהשוואה לאחרים', icon: Search, color: brand.purpleDark },
];

const steps = [
  { number:'01', title:'הכנה עצמית', text:'הגדר מה אתה רוצה ללמוד, הכן שאלות למארח/ת ותאם ציפיות עם הממונה הישיר שלך.' },
  { number:'02', title:'תיאום ציפיות', text:'שיחה מקדימה עם המארח/ת: סקירת היחידה, הגדרת התפקיד ותיאום מועד המפגש.' },
  { number:'03', title:'ההתנסות עצמה', text:'הגע בזמן, אמצו גישה של עניין ורצון ללמוד, ותעדו תובנות חשובות לאורך היום.' },
  { number:'04', title:'שיחת סיכום', text:'שתף מה למדת, מה הפתיע אותך ואילו הזדמנויות לשיתוף פעולה עלו במהלך ההתנסות.' },
  { number:'05', title:'עיבוד ויישום', text:'שקף את המסקנות, בחר רעיונות ליישום ותכנן צעד אחד מעשי להמשך.' },
];

const departments = ['עלייה וקליטה','גיוס ומשאבי אנוש','שליחות וחיבור','שותפויות וקהילות','כספים','שיווק ודיגיטל','מערכות מידע','ביטחון','מרכזי קליטה','מטה ושטח'];
const starterQuestions = {
  guest: ['מה הבאתי כהכנה להתנסות זו?','מה למדתי על היחידה שבה התארחתי?','מה הפתיע אותי בהתנסות?','מה אני רוצה לשנות / לשפר ביחידה שלי?','מה אני רוצה לשמוע מהמארח/ת בפגישת המעקב?','הצעד הבא שלי כאורח/ת:'],
  host: ['מה חשוב לי שהאורח/ת יבין על התפקיד שלי?','אילו תהליכים או דילמות כדאי לחשוף בפניו/ה?','מה אני מקווה שהאורח/ת ייקח/תיקח מההתנסות?','איזו שאלה של האורח/ת גרמה לי לחשוב אחרת?','אילו הזדמנויות לשיתוף פעולה נפתחו?','הצעד הבא שלי כמארח/ת:']
};

function Button({children, active, variant='primary', className='', style={}, onClick}) { return <button onClick={onClick} style={style} className={`btn ${variant} ${active?'active':''} ${className}`}>{children}</button> }
function Card({children, className=''}) { return <div className={`card ${className}`}>{children}</div> }
function TopStat({ title, value, icon: Icon, hint }) { return <Card className="stat"><div><p>{title}</p><b>{value}</b><small>{hint}</small></div><span className="iconBox"><Icon size={22}/></span></Card> }
function GoalCard({ item, selected, onClick }) { const Icon=item.icon; return <button onClick={onClick} className={`goal ${selected?'selected':''}`}><div className="goalInner"><span className="goalIcon" style={{backgroundColor:item.color}}><Icon size={26}/></span><span>{item.title}</span></div>{selected && <CheckCircle2 className="check"/>}</button> }
function StepCard({ step }) { return <Card className="step"><div><h3>{step.title}</h3><p>{step.text}</p></div><strong>{step.number}</strong></Card> }
function QuestionCard({ number, title, value, onChange, color }) { return <div className="question"><div className="qHead"><h4 style={{color}}>{title}</h4><span>{String(number).padStart(2,'0')}</span></div><textarea value={value} onChange={onChange} placeholder="כתבו כאן..." /></div> }

function App(){
 const [page,setPage]=useState('home'); const [goal,setGoal]=useState(''); const [role,setRole]=useState(''); const [name,setName]=useState(''); const [department,setDepartment]=useState(''); const [answers,setAnswers]=useState(Array(6).fill(''));
 const completion = useMemo(()=> Math.round((([goal,role,name,department].filter(Boolean).length + answers.filter(a=>a.trim()).length)/10)*100),[goal,role,name,department,answers]);
 const questionSet = role==='host'?starterQuestions.host:starterQuestions.guest;
 const setAnswer=(i,v)=>setAnswers(prev=>prev.map((x,idx)=>idx===i?v:x));
 const submit=()=>{ const data={goal,role,name,department,answers,date:new Date().toLocaleString('he-IL')}; localStorage.setItem('mibifnim-last-submit', JSON.stringify(data)); alert('הטופס נשמר בדפדפן לצורך הדמו. בשלב הבא נחבר שליחה אמיתית ל-HR / Google Sheet.'); };
 return <div dir="rtl" className="app"><div className="wrap">
  <header><div className="brand"><div className="logo"><Building2/></div><div><small>הסוכנות היהודית</small><h2>מבפנים</h2></div></div><nav><Button active={page==='home'} onClick={()=>setPage('home')}><Home size={16}/> דף הבית</Button><Button active={page==='journey'} onClick={()=>setPage('journey')}><Route size={16}/> 5 שלבי התהליך</Button><Button active={page==='form'} onClick={()=>setPage('form')}><ClipboardList size={16}/> טופס סיכום</Button></nav></header>
  <AnimatePresence mode="wait">
  {page==='home' && <motion.main key="home" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><section className="hero"><h1>לראות את העולם</h1><h1 className="purple">דרך עיניים אחרות</h1><h2>מה יוצא לי מזה?</h2><div className="goals">{goals.map(item=><GoalCard key={item.id} item={item} selected={goal===item.id} onClick={()=>setGoal(item.id)}/>)}</div></section><section className="stats"><TopStat title="חיבורים בין יחידות" value="360°" icon={Users} hint="היכרות עמוקה יותר עם הארגון"/><TopStat title="למידה חוצת ארגון" value="5 שלבים" icon={Lightbulb} hint="מתהליך החשיפה ועד היישום"/><TopStat title="פיתוח עובדים" value="Hands-on" icon={Briefcase} hint="למידה דרך מפגש אמיתי"/><TopStat title="חוויית עובד" value="Win-Win" icon={Medal} hint="גם למארח/ת וגם לאורח/ת"/></section><section className="cta"><div><h3>מוכנים לסכם את ההתנסות?</h3><p>בחרו את התפקיד שלכם ומלאו את טופס הסיכום האישי</p></div><div className="ctaBtns"><Button className="big" style={{backgroundColor:role==='guest'?'#5448e5':brand.blueDark}} onClick={()=>{setRole('guest'); setPage('form')}}>אני האורח/ת 🧳</Button><Button className="big" style={{backgroundColor:role==='host'?brand.orange:'#1c2b4a'}} onClick={()=>{setRole('host'); setPage('form')}}>אני המארח/ת 🏠</Button></div></section></motion.main>}
  {page==='journey' && <motion.main key="journey" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><h2 className="pageTitle">5 שלבי התהליך</h2><div className="steps">{steps.map(step=><StepCard key={step.number} step={step}/>)}</div></motion.main>}
  {page==='form' && <motion.main key="form" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><section className="formGrid"><aside className="panel"><h3>התקדמות</h3><p>מלאו פרטים בסיסיים והשלימו את טופס הסיכום</p><div className="progress"><span>השלמה</span><span>{completion}%</span></div><div className="bar"><i style={{width:`${completion}%`}}/></div><label>שם המארח/ת / האורח/ת</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="הכניסו שם..."/><label>בחרו יחידה</label><div className="dept">{departments.map(item=><button key={item} onClick={()=>setDepartment(item)} className={department===item?'sel':''}>{item}</button>)}</div><label>הגדרת תפקיד</label><div className="roleBtns"><Button variant="outline" active={role==='guest'} onClick={()=>setRole('guest')}>אני האורח/ת</Button><Button variant="outline" active={role==='host'} onClick={()=>setRole('host')}>אני המארח/ת</Button></div><div className="tip"><MessageSquare/><div><b>טיפ קטן</b><p>מומלץ לענות בקצרה אך בכנות. המטרה היא לייצר שיח, למידה ושיפור אמיתי בין יחידות.</p></div></div><div className="bottomBtns"><Button variant="outline" onClick={()=>window.print()}>הדפסה / שמירה</Button><Button onClick={submit} style={{backgroundColor:brand.orange}}>שליחה ל-HR</Button></div></aside><section><div className="formTitle"><h2>טופס סיכום — {role==='host'?'המארח/ת':role==='guest'?'האורח/ת':'בחרו תפקיד'}</h2><p>מלאו/י בסיום יום ההתנסות — לוקח כ-10 דקות</p></div><div className="questions">{questionSet.map((q,i)=><QuestionCard key={q} number={i+1} title={q} value={answers[i]} onChange={e=>setAnswer(i,e.target.value)} color={['#4f46e5',brand.purpleDark,'#e11d48','#d97706','#0891b2','#16a34a'][i]}/>)}</div><div className="links"><Button onClick={()=>setPage('journey')}><ArrowRight size={16}/> מעבר ל-5 השלבים</Button><Button variant="outline" onClick={()=>setPage('home')}><ArrowLeft size={16}/> חזרה לדף הבית</Button></div></section></section></motion.main>}
  </AnimatePresence>
 </div></div>
}

createRoot(document.getElementById('root')).render(<App/>);
