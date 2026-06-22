"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type EventData = {
  id: string;
  title: string;
  code: string;
  status: string;
  current_question_id: string | null;
  current_question_ends_at: string | null;
    paused_remaining_seconds: number | null;
};

type QuestionData = {
  id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  time_limit_seconds: number;
  order_number: number;
};

export default function ScreenPage() {
  const [eventCode, setEventCode] = useState("");
  const [event, setEvent] = useState<EventData | null>(null);
  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [questionsCount, setQuestionsCount] = useState(0);
  const [participantsCount, setParticipantsCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadScreen(code: string) {
    const { data: eventData, error: eventError } = await supabase
      .from("events")
      .select("*")
      .eq("code", code)
      .single();

    if (eventError || !eventData) {
      setEvent(null);
      setQuestion(null);
      setLoading(false);
      return;
    }

    setEvent(eventData as EventData);
    if (eventData.status === "waiting") {
  setTimeLeft(eventData.paused_remaining_seconds || 0);
}

    const { count: participants } = await supabase
      .from("participants")
      .select("*", { count: "exact", head: true })
      .eq("event_id", eventData.id);

    setParticipantsCount(participants || 0);

    const { count: qCount } = await supabase
      .from("questions")
      .select("*", { count: "exact", head: true })
      .eq("event_id", eventData.id);

    setQuestionsCount(qCount || 0);

    if (!eventData.current_question_id) {
      setQuestion(null);
      setTimeLeft(0);
      setLoading(false);
      return;
    }

    const { data: questionData } = await supabase
      .from("questions")
      .select("*")
      .eq("id", eventData.current_question_id)
      .single();

    if (questionData) {
      setQuestion(questionData as QuestionData);
    } else {
      setQuestion(null);
    }

    if (eventData.current_question_ends_at) {
      const secondsLeft = Math.max(
        0,
        Math.ceil(
          (new Date(eventData.current_question_ends_at).getTime() -
            new Date().getTime()) /
            1000
        )
      );

      setTimeLeft(secondsLeft);
    } else {
      setTimeLeft(0);
    }

    setLoading(false);
  }

useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  const codeFromUrl =
    params.get("code") ||
    localStorage.getItem("quiz_admin_event_code") ||
    "";

  if (!codeFromUrl) {
    setEvent(null);
    setQuestion(null);
    setLoading(false);
    return;
  }

  setEventCode(codeFromUrl);
  loadScreen(codeFromUrl);

  const interval = setInterval(() => {
    loadScreen(codeFromUrl);
  }, 1000);

  return () => clearInterval(interval);
}, []);

  const answers = question
    ? [
        ["A", question.option_a],
        ["B", question.option_b],
        ["C", question.option_c],
        ["D", question.option_d],
      ]
    : [];

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#032B25] text-white">
        
        <h1 className="text-4xl font-black">جار تحميل شاشة العرض...</h1>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#032B25] text-white">
        
        <div className="rounded-3xl bg-white/10 p-10 text-center">
          <h1 className="text-4xl font-black text-[#F2C94C]">
            لم يتم العثور على الفعالية
          </h1>
          <p className="mt-4 text-white/70">الكود: {eventCode}</p>
        </div>
      </main>
    );
  }

return (
  <main className="min-h-screen overflow-hidden bg-[#032B25] text-white">
    <section className="relative flex min-h-screen flex-col p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0A6152_0%,#063F36_45%,#032B25_100%)]" />

      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-white p-3">
            <img src="/iac-logo.png" alt="Logo" className="h-14 w-auto" />
          </div>

          <div>
            <h1 className="text-2xl font-black">{event.title}</h1>
            <p className="text-white/60">كود الفعالية: {event.code}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white/20"
          >
            العودة للرئيسية
          </a>

          <div className="rounded-2xl border border-white/15 bg-white/10 px-6 py-3 backdrop-blur">
            <span className="text-white/60">المشاركين: </span>
            <span className="text-2xl font-black text-[#F2C94C]">
              {participantsCount}
            </span>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 px-6 py-3 backdrop-blur">
            <span className="text-white/60">الحالة: </span>
            <span className="text-xl font-black text-[#F2C94C]">
              {event.status}
            </span>
          </div>
        </div>
      </header>

        <div className="relative z-10 flex flex-1 items-center justify-center">
          {!question ? (
            <div className="w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/10 p-10 text-center shadow-2xl backdrop-blur">
              <h2 className="text-5xl font-black text-[#F2C94C]">
                {event.status === "finished"
                  ? "انتهت الفعالية"
                  : "بانتظار بدء السؤال"}
              </h2>

              <p className="mt-5 text-2xl text-white/70">
                يتم الانتقال بين الأسئلة من لوحة التحكم
              </p>
            </div>
          ) : (
            <div className="w-full max-w-5xl rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
              <div className="mb-8 flex items-center justify-between">
                <span className="rounded-full bg-[#F2C94C] px-5 py-2 font-black text-[#063F36]">
                  السؤال {question.order_number} / {questionsCount}
                </span>

               <span
  className={`rounded-full border px-5 py-2 font-black ${
    event.status === "waiting"
      ? "border-[#F2C94C]/40 bg-[#F2C94C]/10 text-[#F2C94C]"
      : timeLeft <= 5
      ? "border-red-300 bg-red-500/20 text-red-100"
      : "border-white/20 text-white"
  }`}
>
{event.status === "waiting"
  ? `وضع الانتظار - ${timeLeft} ثانية متبقية`
  : timeLeft > 0
  ? `${timeLeft} ثانية`
  : "انتهى الوقت"}
</span>
              </div>

              <div className="mb-10 text-center">
  <h2 className="text-4xl font-black leading-relaxed md:text-5xl">
    {question.question_text}
  </h2>

  {event.status === "waiting" && (
    <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#F2C94C]/40 bg-[#F2C94C]/10 px-6 py-4 text-xl font-black text-[#F2C94C]">
      وضع الانتظار — لم يبدأ استقبال الإجابات بعد
    </div>
  )}
</div>

              <div className="grid gap-5 md:grid-cols-2">
                {answers.map(([letter, answer]) => (
                  <div
                    key={letter}
                    className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/10 p-5 text-2xl font-black"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2C94C] text-[#063F36]">
                      {letter}
                    </span>
                    <span>{answer}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}