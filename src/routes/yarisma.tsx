import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { useState } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/use-auth";
import { addScore, setPendingScore } from "@/lib/local-store";
import {
  calculateScore,
  QUESTIONS_PER_ROUND,
  quizQuestions,
  scoreMessage,
  type QuizQuestion,
} from "@/lib/quiz";

export const Route = createFileRoute("/yarisma")({
  head: () => ({
    meta: [
      { title: "Bilgi Yarışması | İstanbul'u Keşfet" },
      {
        name: "description",
        content: "İstanbul hakkında 10 çoktan seçmeli soru. Puanını topla, liderlik tablosuna gir.",
      },
      { property: "og:title", content: "Bilgi Yarışması | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content: "İstanbul hakkında 10 çoktan seçmeli soru. Puanını topla, liderlik tablosuna gir.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function pickQuestions(): QuizQuestion[] {
  const pool = [...quizQuestions];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = pool[i];
    const b = pool[j];
    if (a && b) {
      pool[i] = b;
      pool[j] = a;
    }
  }
  return pool.slice(0, QUESTIONS_PER_ROUND);
}

function Page() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [saved, setSaved] = useState(false);

  const start = () => {
    setQuestions(pickQuestions());
    setIndex(0);
    setSelected(null);
    setCorrect(0);
    setSaved(false);
    setPhase("play");
  };

  const q = questions[index];
  const total = questions.length;
  const maxScore = calculateScore(total);

  const choose = (i: number) => {
    if (selected !== null || !q) return;
    setSelected(i);
    if (i === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    const entry = {
      score: calculateScore(correct),
      correct,
      total,
      date: new Date().toISOString(),
    };
    if (user) {
      addScore(user.id, entry);
      setSaved(true);
    } else {
      setPendingScore(entry);
    }
    setPhase("done");
  };

  return (
    <>
      <PageHero
        eyebrow="Bilgi Yarışması"
        title="İstanbul'u ne kadar tanıyorsun?"
        description="Her turda 10 soru, her doğru cevap 10 puan. En yüksek puanın liderlik tablosunda yer alır."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {phase === "intro" ? (
          <div className="rounded-3xl bg-card p-8 text-center shadow-card sm:p-12">
            <Trophy className="mx-auto size-12 text-sun" aria-hidden />
            <h2 className="mt-4 text-3xl font-extrabold">Hazır mısın?</h2>
            <p className="mt-2 text-muted-foreground">
              Sorular her turda karışık gelir.{" "}
              {user
                ? "Puanın hesabına kaydedilecek."
                : "Puanını kaydetmek için yarışma sonunda giriş yapabilirsin."}
            </p>
            <Button
              onClick={start}
              size="lg"
              className="mt-6 h-12 rounded-full bg-sun px-8 text-base font-semibold text-sun-foreground hover:bg-sun/90"
            >
              Yarışmayı Başlat
            </Button>
          </div>
        ) : null}

        {phase === "play" && q ? (
          <div className="rounded-3xl bg-card p-6 shadow-card sm:p-10">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>
                Soru {index + 1} / {total}
              </span>
              <span className="text-teal-deep">Puan: {calculateScore(correct)}</span>
            </div>
            <Progress
              value={((index + (selected !== null ? 1 : 0)) / total) * 100}
              className="mt-3"
            />
            <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{q.question}</h2>
            <div className="mt-6 grid gap-3">
              {q.options.map((opt, i) => {
                const isAnswer = i === q.answer;
                const state =
                  selected === null
                    ? "idle"
                    : isAnswer
                      ? "right"
                      : i === selected
                        ? "wrong"
                        : "dim";
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={selected !== null}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left font-medium transition-colors ${
                      state === "idle"
                        ? "cursor-pointer border-border hover:border-secondary hover:bg-accent"
                        : state === "right"
                          ? "border-success bg-success/10"
                          : state === "wrong"
                            ? "border-destructive bg-destructive/10"
                            : "border-border opacity-60"
                    }`}
                  >
                    {opt}
                    {state === "right" ? (
                      <CheckCircle2
                        className="size-5 shrink-0 text-success"
                        aria-label="Doğru cevap"
                      />
                    ) : null}
                    {state === "wrong" ? (
                      <XCircle
                        className="size-5 shrink-0 text-destructive"
                        aria-label="Yanlış cevap"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
            {selected !== null ? (
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p role="status" className="text-sm text-muted-foreground">
                  <strong className="text-foreground">
                    {selected === q.answer ? "Doğru!" : "Yanlış."}
                  </strong>{" "}
                  {q.explanation}
                </p>
                <Button onClick={next} className="h-11 shrink-0 rounded-full px-6">
                  {index + 1 < total ? "Sonraki Soru" : "Sonucu Gör"}
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}

        {phase === "done" ? (
          <div className="rounded-3xl bg-gradient-sea p-8 text-center text-primary-foreground shadow-card sm:p-12">
            <p className="text-sm font-bold uppercase tracking-widest text-secondary">Sonuç</p>
            <p className="mt-3 font-display text-7xl font-extrabold text-sun">
              {calculateScore(correct)}
            </p>
            <p className="mt-1 text-primary-foreground/80">
              {maxScore} üzerinden · {correct} doğru, {total - correct} yanlış
            </p>
            <h2 className="mt-5 text-2xl font-bold">
              {scoreMessage(calculateScore(correct), maxScore)}
            </h2>
            <p role="status" className="mt-3 text-sm text-primary-foreground/85">
              {saved
                ? "Puanın kaydedildi ve liderlik tablosuna eklendi."
                : "Puanın henüz kaydedilmedi. Giriş yaptığında ya da üye olduğunda hesabına eklenecek."}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {saved ? (
                <Button
                  asChild
                  className="h-11 rounded-full bg-sun px-6 font-semibold text-sun-foreground hover:bg-sun/90"
                >
                  <Link to="/liderlik">Liderlik Tablosunu Gör</Link>
                </Button>
              ) : (
                <>
                  <Button
                    asChild
                    className="h-11 rounded-full bg-sun px-6 font-semibold text-sun-foreground hover:bg-sun/90"
                  >
                    <Link to="/kayit">Üye Ol ve Kaydet</Link>
                  </Button>
                  <Button
                    asChild
                    className="h-11 rounded-full bg-secondary px-6 font-semibold text-secondary-foreground hover:bg-secondary/90"
                  >
                    <Link to="/giris">Giriş Yap</Link>
                  </Button>
                </>
              )}
              <Button
                onClick={start}
                variant="ghost"
                className="h-11 rounded-full px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <RotateCcw /> Tekrar Oyna
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
