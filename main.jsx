import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Eye,
  Handshake,
  Home,
  Lightbulb,
  Medal,
  MessageSquare,
  Route,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const brand = {
  orange: "#e34612",
  purpleDark: "#942e77",
  blueDark: "#00489a",
  orangeLight: "#eda032",
  purpleLight: "#9087af",
};

const goals = [
  {
    id: "see",
    title: "להיחשף לאיך הדברים עובדים במקום אחר",
    icon: Eye,
    color: brand.blueDark,
  },
  {
    id: "connect",
    title: "ליצור קשרים ורשתות בלתי פורמליות בארגון",
    icon: Handshake,
    color: brand.orangeLight,
  },
  {
    id: "skills",
    title: "לפתח מיומנויות וכישורים מגוונים",
    icon: Sparkles,
    color: "#65a30d",
  },
  {
    id: "process",
    title: "לבחון את תהליכי העבודה שלך בהשוואה לאחרים",
    icon: Search,
    color: brand.purpleDark,
  },
];

const steps = [
  {
    number: "01",
    title: "הכנה עצמית",
    text: "הגדר מה אתה רוצה ללמוד, הכן שאלות למארח/ת ותאם ציפיות עם הממונה הישיר שלך.",
  },
  {
    number: "02",
    title: "תיאום ציפיות",
    text: "שיחה מקדימה עם המארח/ת: סקירת היחידה, הגדרת התפקיד ותיאום מועד המפגש.",
  },
  {
    number: "03",
    title: "ההתנסות עצמה",
    text: "הגע בזמן, אמצו גישה של עניין ורצון ללמוד, ותעדו תובנות חשובות לאורך היום.",
  },
  {
    number: "04",
    title: "שיחת סיכום",
    text: "שתף מה למדת, מה הפתיע אותך ואילו הזדמנויות לשיתוף פעולה עלו במהלך ההתנסות.",
  },
  {
    number: "05",
    title: "עיבוד ויישום",
    text: "שקף את המסקנות, בחר רעיונות ליישום ותכנן צעד אחד מעשי להמשך.",
  },
];

const departments = [
  "עלייה וקליטה",
  "גיוס ומשאבי אנוש",
  "שליחות וחיבור",
  "שותפויות וקהילות",
  "כספים",
  "שיווק ודיגיטל",
  "מערכות מידע",
  "ביטחון",
  "מרכזי קליטה",
  "מטה ושטח",
];

const starterQuestions = {
  guest: [
    "מה הבאתי כהכנה להתנסות זו?",
    "מה למדתי על היחידה שלי דרך עיני המארח/ת?",
    "מה הפתיע אותי באורח / בשאלות שלו?",
    "מה אני רוצה לשנות / לשפר ביחידה שלי?",
    "מה אני רוצה לשמוע מהמארח בפגישת המעקב?",
    "הצעד הבא שלי כמארח/ת:",
  ],
  host: [
    "מה חשוב לי שהאורח/ת יבין על התפקיד שלי?",
    "אילו תהליכים או דילמות כדאי לחשוף בפניו/ה?",
    "מה אני מקווה שהאורח/ת ייקח/תיקח מההתנסות?",
    "איזו שאלה של האורח/ת גרמה לי לחשוב אחרת?",
    "אילו הזדמנויות לשיתוף פעולה נפתחו?",
    "הצעד הבא שלי כמארח/ת:",
  ],
};

function TopStat({ title, value, icon: Icon, hint }) {
  return (
    <Card className="rounded-3xl border-0 bg-white/80 shadow-sm backdrop-blur">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{hint}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-3">
            <Icon className="h-5 w-5 text-slate-700" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function GoalCard({ item, selected, onClick }) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      className={`group w-full rounded-[28px] border text-right transition-all ${
        selected ? "border-slate-900 bg-white shadow-md" : "border-slate-200 bg-white/70 hover:bg-white hover:shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
            style={{ backgroundColor: item.color }}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div className="text-lg leading-8 text-slate-700">{item.title}</div>
        </div>
        {selected && <CheckCircle2 className="h-6 w-6 text-emerald-600" />}
      </div>
    </button>
  );
}

function StepCard({ step }) {
  return (
    <Card className="rounded-[30px] border border-slate-200 bg-white/80 shadow-sm">
      <CardContent className="p-8 md:p-10">
        <div className="flex items-start justify-between gap-6">
          <div className="text-right">
            <h3 className="text-3xl font-bold text-slate-900">{step.title}</h3>
            <p className="mt-4 max-w-3xl text-xl leading-9 text-slate-500">{step.text}</p>
          </div>
          <div className="text-6xl font-extrabold tracking-tight text-indigo-200">{step.number}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuestionCard({ number, title, value, onChange, color }) {
  return (
    <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h4 className="text-2xl font-bold" style={{ color }}>{title}</h4>
        <span className="text-3xl font-extrabold text-slate-300">{String(number).padStart(2, "0")}</span>
      </div>
      <Textarea
        value={value}
        onChange={onChange}
        placeholder="כתבו כאן..."
        className="min-h-[150px] resize-none rounded-2xl border-slate-200 text-lg leading-8"
      />
    </div>
  );
}

export default function MabefnimApp() {
  const [page, setPage] = useState("home");
  const [goal, setGoal] = useState("");
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [answers, setAnswers] = useState(Array(6).fill(""));
  const [submitStatus, setSubmitStatus] = useState("");

  const completion = useMemo(() => {
    const base = [goal, role, name, department].filter(Boolean).length;
    const filled = answers.filter((a) => a.trim()).length;
    return Math.round(((base + filled) / 10) * 100);
  }, [goal, role, name, department, answers]);

  const questionSet = role === "host" ? starterQuestions.host : starterQuestions.guest;

  const setAnswer = (index, value) => {
    setAnswers((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const handleSubmit = async () => {
    setSubmitStatus("שולח...");

    const selectedGoal = goals.find((item) => item.id === goal)?.title || "לא נבחר";
    const selectedRole = role === "host" ? "מארח/ת" : role === "guest" ? "אורח/ת" : "לא נבחר";

    const formData = new FormData();
    formData.append("שם", name || "לא מולא");
    formData.append("יחידה", department || "לא נבחרה");
    formData.append("תפקיד בהתנסות", selectedRole);
    formData.append("מה מעניין אותי", selectedGoal);
    questionSet.forEach((question, index) => {
      formData.append(question, answers[index] || "לא מולא");
    });
    formData.append("_subject", "טופס סיכום חדש - מבפנים | הסוכנות היהודית");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/anaa@jafi.org", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("שליחה נכשלה");
      }

      setSubmitStatus("הטופס נשלח בהצלחה ל-HR ✅");
    } catch (error) {
      setSubmitStatus("לא הצלחנו לשלוח כרגע. אפשר לנסות שוב בעוד רגע.");
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#f3f4f6] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 lg:px-10">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${brand.blueDark}, ${brand.purpleDark})` }}>
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm text-slate-500">הסוכנות היהודית</div>
              <div className="text-2xl font-extrabold">מבפנים</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant={page === "home" ? "default" : "outline"} className="rounded-2xl" onClick={() => setPage("home")}>
              <Home className="ml-2 h-4 w-4" /> דף הבית
            </Button>
            <Button variant={page === "journey" ? "default" : "outline"} className="rounded-2xl" onClick={() => setPage("journey")}>
              <Route className="ml-2 h-4 w-4" /> 5 שלבי התהליך
            </Button>
            <Button variant={page === "form" ? "default" : "outline"} className="rounded-2xl" onClick={() => setPage("form")}>
              <ClipboardList className="ml-2 h-4 w-4" /> טופס סיכום
            </Button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {page === "home" && (
            <motion.div key="home" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <section className="rounded-[36px] bg-[#f3f4f6] px-4 py-8 md:px-8 md:py-10">
                <div className="text-center">
                  <h1 className="text-5xl font-extrabold leading-tight text-slate-900 md:text-7xl">לראות את העולם</h1>
                  <div className="mt-3 text-5xl font-extrabold md:text-7xl" style={{ color: "#5b5ce9" }}>דרך עיניים אחרות</div>
                </div>

                <div className="mt-16 text-center">
                  <h2 className="text-3xl font-extrabold md:text-5xl">מה יוצא לי מזה?</h2>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {goals.map((item) => (
                    <GoalCard key={item.id} item={item} selected={goal === item.id} onClick={() => setGoal(item.id)} />
                  ))}
                </div>
              </section>

              <section className="mt-10 grid gap-4 md:grid-cols-4">
                <TopStat title="חיבורים בין יחידות" value="360°" icon={Users} hint="היכרות עמוקה יותר עם הארגון" />
                <TopStat title="למידה חוצת ארגון" value="5 שלבים" icon={Lightbulb} hint="מתהליך החשיפה ועד היישום" />
                <TopStat title="פיתוח עובדים" value="Hands-on" icon={Briefcase} hint="למידה דרך מפגש אמיתי" />
                <TopStat title="חוויית עובד" value="Win-Win" icon={Medal} hint="גם למארח/ת וגם לאורח/ת" />
              </section>

              <section className="mt-10 rounded-[32px] bg-white p-6 shadow-sm md:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-3xl font-extrabold">מוכנים לסכם את ההתנסות?</h3>
                    <p className="mt-2 text-xl text-slate-500">בחרו את התפקיד שלכם ומלאו את טופס הסיכום האישי</p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      className="h-14 rounded-2xl px-8 text-2xl font-bold"
                      style={{ backgroundColor: role === "guest" ? "#5448e5" : brand.blueDark }}
                      onClick={() => {
                        setRole("guest");
                        setPage("form");
                      }}
                    >
                      אני האורח/ת <span className="mr-2">🧳</span>
                    </Button>
                    <Button
                      className="h-14 rounded-2xl px-8 text-2xl font-bold"
                      style={{ backgroundColor: role === "host" ? brand.orange : "#1c2b4a" }}
                      onClick={() => {
                        setRole("host");
                        setPage("form");
                      }}
                    >
                      אני המארח/ת <span className="mr-2">🏠</span>
                    </Button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {page === "journey" && (
            <motion.div key="journey" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <section className="px-1 py-4">
                <h2 className="mb-10 text-center text-5xl font-extrabold">5 שלבי התהליך</h2>
                <div className="space-y-7">
                  {steps.map((step) => (
                    <StepCard key={step.number} step={step} />
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {page === "form" && (
            <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <section className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
                <Card className="order-2 rounded-[30px] border-0 bg-white/85 shadow-sm lg:order-1">
                  <CardHeader>
                    <CardTitle className="text-3xl font-extrabold">התקדמות</CardTitle>
                    <CardDescription className="text-lg">מלאו פרטים בסיסיים והשלימו את טופס הסיכום</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span>השלמה</span>
                        <span>{completion}%</span>
                      </div>
                      <Progress value={completion} className="h-3" />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-slate-600">שם המארח/ת / האורח/ת</label>
                      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="הכניסו שם..." className="h-14 rounded-2xl border-slate-200 text-lg" />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-slate-600">בחרו יחידה</label>
                      <div className="grid grid-cols-2 gap-2">
                        {departments.map((item) => (
                          <button
                            key={item}
                            onClick={() => setDepartment(item)}
                            className={`rounded-2xl border px-3 py-3 text-sm transition ${department === item ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"}`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-slate-600">הגדרת תפקיד</label>
                      <div className="flex gap-3">
                        <Button
                          variant={role === "guest" ? "default" : "outline"}
                          className="flex-1 rounded-2xl"
                          onClick={() => setRole("guest")}
                        >
                          אני האורח/ת
                        </Button>
                        <Button
                          variant={role === "host" ? "default" : "outline"}
                          className="flex-1 rounded-2xl"
                          onClick={() => setRole("host")}
                        >
                          אני המארח/ת
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-[24px] p-5 text-white" style={{ background: `linear-gradient(135deg, ${brand.blueDark}, ${brand.purpleDark})` }}>
                      <div className="flex items-start gap-3">
                        <MessageSquare className="mt-1 h-5 w-5" />
                        <div>
                          <p className="text-lg font-bold">טיפ קטן</p>
                          <p className="mt-1 leading-7 text-white/90">מומלץ לענות בקצרה אך בכנות. המטרה היא לייצר שיח, למידה ושיפור אמיתי בין יחידות.</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1 rounded-2xl">
                        הדפסה / שמירה
                      </Button>
                      <Button className="flex-1 rounded-2xl" style={{ backgroundColor: brand.orange }} onClick={handleSubmit}>
                        שליחה ל-HR
                      </Button>
                    </div>

                    {submitStatus && (
                      <div className="rounded-2xl bg-slate-50 p-4 text-center text-sm font-medium text-slate-700">
                        {submitStatus}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="order-1 lg:order-2">
                  <div className="mb-6 rounded-[30px] bg-transparent p-2">
                    <div className="text-5xl font-extrabold text-slate-900">
                      טופס סיכום — {role === "host" ? "המארח/ת" : role === "guest" ? "האורח/ת" : "בחרו תפקיד"}
                    </div>
                    <p className="mt-3 text-2xl text-slate-400">מלאו/י בסיום יום ההתנסות — לוקח כ-10 דקות</p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {(questionSet || starterQuestions.guest).map((question, index) => {
                      const colors = ["#4f46e5", brand.purpleDark, "#e11d48", "#d97706", "#0891b2", "#16a34a"];
                      return (
                        <QuestionCard
                          key={question}
                          number={index + 1}
                          title={question}
                          value={answers[index]}
                          onChange={(e) => setAnswer(index, e.target.value)}
                          color={colors[index % colors.length]}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button className="rounded-2xl px-6" onClick={() => setPage("journey")}>
                      <ArrowRight className="ml-2 h-4 w-4" /> מעבר ל-5 השלבים
                    </Button>
                    <Button variant="outline" className="rounded-2xl px-6" onClick={() => setPage("home")}>
                      <ArrowLeft className="ml-2 h-4 w-4" /> חזרה לדף הבית
                    </Button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
