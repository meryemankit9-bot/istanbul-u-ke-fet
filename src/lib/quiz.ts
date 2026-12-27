export type QuizQuestion = {
  id: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const POINTS_PER_CORRECT = 10;
export const QUESTIONS_PER_ROUND = 10;

export const quizQuestions: QuizQuestion[] = [
  {
    id: "kita",
    question: "İstanbul hangi iki kıtaya yayılmıştır?",
    options: ["Avrupa ve Afrika", "Avrupa ve Asya", "Asya ve Afrika", "Yalnızca Avrupa"],
    answer: 1,
    explanation: "İstanbul, Boğaz'ın iki yakasında Avrupa ve Asya kıtalarına yayılır.",
  },
  {
    id: "ayasofya",
    question: "Ayasofya hangi imparatorun döneminde, 537 yılında tamamlanmıştır?",
    options: ["I. Konstantin", "II. Theodosius", "I. Justinianus", "Herakleios"],
    answer: 2,
    explanation: "Bugünkü Ayasofya, Bizans İmparatoru I. Justinianus döneminde inşa edildi.",
  },
  {
    id: "galata",
    question: "Galata Kulesi'ni 1348 yılında kimler inşa etmiştir?",
    options: ["Venedikliler", "Cenevizliler", "Osmanlılar", "Romalılar"],
    answer: 1,
    explanation: "Kule, Galata'daki Ceneviz kolonisinin surlarının parçası olarak yapıldı.",
  },
  {
    id: "fetih-yil",
    question: "İstanbul hangi yılda fethedilmiştir?",
    options: ["1071", "1299", "1453", "1517"],
    answer: 2,
    explanation: "İstanbul, 29 Mayıs 1453'te Osmanlılar tarafından fethedildi.",
  },
  {
    id: "fetih-padisah",
    question: "İstanbul'u fetheden Osmanlı padişahı kimdir?",
    options: ["Yavuz Sultan Selim", "Kanuni Sultan Süleyman", "II. Murad", "Fatih Sultan Mehmed"],
    answer: 3,
    explanation: "II. Mehmed, fetihten sonra 'Fatih' unvanıyla anılmıştır.",
  },
  {
    id: "medusa",
    question: "Yerebatan Sarnıcı'nda iki sütunun kaidesinde hangi mitolojik figürün başı bulunur?",
    options: ["Medusa", "Zeus", "Poseidon", "Athena"],
    answer: 0,
    explanation: "Sarnıcın kuzeybatı köşesindeki iki Medusa başı en ünlü ayrıntısıdır.",
  },
  {
    id: "kanlica",
    question: "Kanlıca yoğurdu geleneksel olarak üzerine ne serpilerek yenir?",
    options: ["Tuz", "Pul biber", "Pudra şekeri", "Tarçın"],
    answer: 2,
    explanation: "Kanlıca yoğurdu, üzerine pudra şekeri serpilerek ikram edilmesiyle bilinir.",
  },
  {
    id: "kizkulesi",
    question: "Kız Kulesi hangi ilçenin açıklarında yer alır?",
    options: ["Beşiktaş", "Üsküdar", "Kadıköy", "Sarıyer"],
    answer: 1,
    explanation: "Kız Kulesi, Üsküdar'da Salacak açıklarındaki küçük bir adacığın üzerindedir.",
  },
  {
    id: "kasikci",
    question: "Topkapı Sarayı'nda sergilenen 86 karatlık ünlü elmasın adı nedir?",
    options: ["Kaşıkçı Elması", "Kohinoor", "Umut Elması", "Sultan Elması"],
    answer: 0,
    explanation: "Kaşıkçı Elması, Topkapı Sarayı Hazine bölümünün en değerli parçalarındandır.",
  },
  {
    id: "ilce-sayisi",
    question: "İstanbul'un kaç ilçesi vardır?",
    options: ["25", "32", "39", "45"],
    answer: 2,
    explanation: "İstanbul, 25'i Avrupa ve 14'ü Anadolu yakasında olmak üzere 39 ilçeden oluşur.",
  },
  {
    id: "bogaz",
    question: "İstanbul Boğazı hangi iki denizi birbirine bağlar?",
    options: [
      "Ege Denizi ve Akdeniz",
      "Karadeniz ve Marmara Denizi",
      "Marmara Denizi ve Ege Denizi",
      "Karadeniz ve Akdeniz",
    ],
    answer: 1,
    explanation: "Boğaz, kuzeyde Karadeniz'i güneyde Marmara Denizi'ne bağlar.",
  },
  {
    id: "kumpir",
    question: "Kumpiriyle ünlü İstanbul semti hangisidir?",
    options: ["Ortaköy", "Balat", "Moda", "Bebek"],
    answer: 0,
    explanation: "Ortaköy, cami manzarası eşliğinde yenen kumpirleriyle tanınır.",
  },
  {
    id: "eski-ad",
    question: "Aşağıdakilerden hangisi İstanbul'un tarihteki adlarından biri değildir?",
    options: ["Byzantion", "Konstantinopolis", "Dersaadet", "Smyrna"],
    answer: 3,
    explanation: "Smyrna, İzmir'in antik adıdır; diğerleri İstanbul için kullanılmıştır.",
  },
  {
    id: "kopru",
    question: "Boğaz'ın ilk köprüsü olan 15 Temmuz Şehitler Köprüsü hangi yıl açılmıştır?",
    options: ["1953", "1973", "1988", "2016"],
    answer: 1,
    explanation: "Köprü, Cumhuriyet'in 50. yılında, 30 Ekim 1973'te hizmete girdi.",
  },
  {
    id: "kapalicarsi",
    question: "Kapalıçarşı hangi ilçede bulunur?",
    options: ["Beyoğlu", "Eyüpsultan", "Fatih", "Şişli"],
    answer: 2,
    explanation: "Dünyanın en eski kapalı çarşılarından biri olan Kapalıçarşı, Fatih'tedir.",
  },
  {
    id: "buyukada",
    question: "Büyükada hangi ilçeye bağlıdır?",
    options: ["Kartal", "Adalar", "Maltepe", "Kadıköy"],
    answer: 1,
    explanation: "Büyükada, Marmara Denizi'ndeki Adalar ilçesinin en büyük adasıdır.",
  },
];

/** Her doğru cevap 10 puandır. */
export function calculateScore(correctCount: number): number {
  return Math.max(0, correctCount) * POINTS_PER_CORRECT;
}

export type ScoreRecord = {
  id: string;
  userId: string;
  score: number;
  correct: number;
  total: number;
  date: string;
};

export type LeaderboardRow = {
  userId: string;
  name: string;
  bestScore: number;
  attempts: number;
  achievedAt: string;
};

/**
 * Liderlik tablosu: her kullanıcı en yüksek puanıyla bir kez yer alır.
 * Eşitlikte puana daha önce ulaşan üstte sıralanır.
 */
export function buildLeaderboard(
  scores: ScoreRecord[],
  users: { id: string; name: string }[],
): LeaderboardRow[] {
  const names = new Map(users.map((u) => [u.id, u.name]));
  const rows = new Map<string, LeaderboardRow>();
  for (const s of scores) {
    const name = names.get(s.userId);
    if (name === undefined) continue;
    const row = rows.get(s.userId);
    if (!row) {
      rows.set(s.userId, {
        userId: s.userId,
        name,
        bestScore: s.score,
        attempts: 1,
        achievedAt: s.date,
      });
      continue;
    }
    row.attempts += 1;
    if (s.score > row.bestScore || (s.score === row.bestScore && s.date < row.achievedAt)) {
      row.bestScore = s.score;
      row.achievedAt = s.date;
    }
  }
  return [...rows.values()].sort(
    (a, b) => b.bestScore - a.bestScore || a.achievedAt.localeCompare(b.achievedAt),
  );
}

export function scoreMessage(score: number, max: number): string {
  const ratio = max === 0 ? 0 : score / max;
  if (ratio === 1) return "Kusursuz! Gerçek bir İstanbul uzmanısın.";
  if (ratio >= 0.7) return "Harika! İstanbul'u çok iyi tanıyorsun.";
  if (ratio >= 0.4) return "Fena değil! Biraz daha keşifle zirveye çıkarsın.";
  return "Keşfedecek çok şey var. Sayfaları gez, tekrar dene!";
}
