import { describe, expect, it } from "vitest";

import { buildLeaderboard, calculateScore, quizQuestions, type ScoreRecord } from "@/lib/quiz";

const rec = (userId: string, score: number, date: string): ScoreRecord => ({
  id: `${userId}-${date}`,
  userId,
  score,
  correct: score / 10,
  total: 10,
  date,
});

describe("yarışma puanı", () => {
  it("her doğru cevap 10 puan getirir", () => {
    expect(calculateScore(0)).toBe(0);
    expect(calculateScore(7)).toBe(70);
    expect(calculateScore(10)).toBe(100);
  });

  it("her sorunun doğru cevabı dört seçenekten biridir", () => {
    for (const q of quizQuestions) {
      expect(q.options[q.answer]).toBeTypeOf("string");
    }
  });
});

describe("liderlik tablosu", () => {
  const users = [
    { id: "a", name: "Ayşe" },
    { id: "b", name: "Burak" },
  ];

  it("her kullanıcıyı en yüksek puanıyla bir kez, puana göre sıralı gösterir", () => {
    const rows = buildLeaderboard(
      [rec("a", 40, "2026-01-01"), rec("b", 90, "2026-01-02"), rec("a", 80, "2026-01-03")],
      users,
    );
    expect(rows.map((r) => [r.name, r.bestScore, r.attempts])).toEqual([
      ["Burak", 90, 1],
      ["Ayşe", 80, 2],
    ]);
  });

  it("eşit puanda önce ulaşan üstte yer alır", () => {
    const rows = buildLeaderboard([rec("a", 70, "2026-02-02"), rec("b", 70, "2026-02-01")], users);
    expect(rows.map((r) => r.name)).toEqual(["Burak", "Ayşe"]);
  });
});
