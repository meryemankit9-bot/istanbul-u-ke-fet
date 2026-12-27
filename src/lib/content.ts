import type { ImageKey } from "@/lib/images";

export type Landmark = {
  id: string;
  name: string;
  image: ImageKey;
  era: string;
  location: string;
  summary: string;
  facts: string[];
};

export const landmarks: Landmark[] = [
  {
    id: "ayasofya",
    name: "Ayasofya",
    image: "ayasofya",
    era: "537",
    location: "Sultanahmet, Fatih",
    summary:
      "Bizans İmparatoru I. Justinianus'un yaptırdığı Ayasofya, dev kubbesiyle yaklaşık bin yıl boyunca dünyanın en büyük kapalı mekânlarından biri oldu. Kilise, cami ve müze olarak kullanılan yapı, bugün yeniden cami olarak ziyaret ediliyor.",
    facts: [
      "Mimarları Trallesli Anthemios ve Miletli İsidoros'tur.",
      "Ana kubbesi yerden yaklaşık 55 metre yüksektedir.",
      "Yalnızca beş yıl gibi kısa bir sürede tamamlanmıştır.",
    ],
  },
  {
    id: "galata",
    name: "Galata Kulesi",
    image: "galata",
    era: "1348",
    location: "Galata, Beyoğlu",
    summary:
      "Cenevizlilerin surlarının en yüksek noktası olarak inşa ettiği Galata Kulesi, yüzyıllardır Haliç'i ve Tarihi Yarımada'yı izleyen bir gözcü gibi. Seyir terasından İstanbul'un 360 derecelik manzarası görülür.",
    facts: [
      "Yaklaşık 67 metre yüksekliğindedir.",
      "Osmanlı döneminde yangın gözetleme kulesi olarak kullanıldı.",
      "Rivayete göre Hezarfen Ahmed Çelebi buradan Üsküdar'a uçmuştur.",
    ],
  },
  {
    id: "kizkulesi",
    name: "Kız Kulesi",
    image: "kizkulesi",
    era: "MÖ 5. yüzyıl",
    location: "Salacak, Üsküdar",
    summary:
      "Boğaz'ın Marmara'ya açıldığı noktada, küçük bir adacığın üzerinde yükselen Kız Kulesi, İstanbul'un en romantik simgesidir. Gümrük istasyonu, deniz feneri ve karantina yeri olarak kullanılmış, hakkında sayısız efsane anlatılmıştır.",
    facts: [
      "Kıyıya uzaklığı yaklaşık 200 metredir.",
      "Bugünkü görünümünü Osmanlı döneminde almıştır.",
      "Kapsamlı restorasyonun ardından 2023'te yeniden ziyarete açıldı.",
    ],
  },
  {
    id: "topkapi",
    name: "Topkapı Sarayı",
    image: "topkapi",
    era: "1478",
    location: "Sarayburnu, Fatih",
    summary:
      "Fatih Sultan Mehmed'in yaptırdığı Topkapı Sarayı, yaklaşık 400 yıl boyunca Osmanlı İmparatorluğu'nun yönetim merkezi ve padişahların evi oldu. Avluları, Harem'i ve hazine dairesiyle bugün dünyanın en çok ziyaret edilen müzelerinden biridir.",
    facts: [
      "1924'te müzeye dönüştürülmüştür.",
      "86 karatlık Kaşıkçı Elması burada sergilenir.",
      "Dört büyük avlu ve Harem bölümünden oluşur.",
    ],
  },
  {
    id: "yerebatan",
    name: "Yerebatan Sarnıcı",
    image: "yerebatan",
    era: "532",
    location: "Sultanahmet, Fatih",
    summary:
      "Şehrin su ihtiyacını karşılamak için yapılan Yerebatan Sarnıcı, sütun ormanı ve suya yansıyan ışıklarıyla büyüleyici bir yeraltı sarayıdır. Kaidelerdeki ters ve yan duran Medusa başları sarnıcın en gizemli köşesidir.",
    facts: [
      "336 mermer sütun tavanı taşır.",
      "Her bir sütun yaklaşık 9 metre yüksekliğindedir.",
      "Yaklaşık 100 bin ton su depolayabilir.",
    ],
  },
];

export type District = {
  id: string;
  name: string;
  image: ImageKey;
  side: "Avrupa Yakası" | "Anadolu Yakası";
  tagline: string;
  description: string;
  highlights: string[];
};

export const districts: District[] = [
  {
    id: "fatih",
    name: "Fatih",
    image: "fatih",
    side: "Avrupa Yakası",
    tagline: "Tarihi Yarımada'nın kalbi",
    description:
      "Surlarla çevrili eski İstanbul. Bizans'tan Osmanlı'ya iki imparatorluğun başkentinin izleri her sokakta karşınıza çıkar.",
    highlights: ["Sultanahmet Camii", "Kapalıçarşı", "Süleymaniye", "Balat"],
  },
  {
    id: "beyoglu",
    name: "Beyoğlu",
    image: "beyoglu",
    side: "Avrupa Yakası",
    tagline: "Kültür, sanat ve eğlence",
    description:
      "Nostaljik tramvayı, pasajları, galerileri ve hiç uyumayan sokaklarıyla şehrin en hareketli ilçesi.",
    highlights: ["İstiklal Caddesi", "Galata", "Taksim Meydanı", "Karaköy"],
  },
  {
    id: "besiktas",
    name: "Beşiktaş",
    image: "besiktas",
    side: "Avrupa Yakası",
    tagline: "Saraylar ve Boğaz kıyısı",
    description:
      "Osmanlı'nın son dönem saraylarına ev sahipliği yapan, çarşısı ve sahil semtleriyle capcanlı bir Boğaz ilçesi.",
    highlights: ["Dolmabahçe Sarayı", "Ortaköy", "Yıldız Parkı", "Bebek"],
  },
  {
    id: "sariyer",
    name: "Sarıyer",
    image: "sariyer",
    side: "Avrupa Yakası",
    tagline: "Hisarlar, korular ve balıkçı köyleri",
    description:
      "Boğaz'ın Karadeniz'e uzanan yeşil kıyısı. Lale zamanı Emirgan, sabah kahvaltısında Rumeli Hisarı manzarası.",
    highlights: ["Rumeli Hisarı", "Emirgan Korusu", "Belgrad Ormanı", "Rumeli Kavağı"],
  },
  {
    id: "eyupsultan",
    name: "Eyüpsultan",
    image: "eyup",
    side: "Avrupa Yakası",
    tagline: "Haliç'in manevi durağı",
    description:
      "Yüzyıllardır ziyaret edilen camisi ve türbesiyle huzur veren, tepesinden Haliç'in en güzel manzarasını sunan ilçe.",
    highlights: ["Eyüp Sultan Camii", "Pierre Loti Tepesi", "Teleferik", "Haliç kıyısı"],
  },
  {
    id: "uskudar",
    name: "Üsküdar",
    image: "uskudar",
    side: "Anadolu Yakası",
    tagline: "Gün batımının en güzel hali",
    description:
      "Tarihi camileri, sahil yolu ve Boğaz boyunca dizilen semtleriyle Anadolu yakasının en köklü ilçesi.",
    highlights: ["Kız Kulesi", "Çamlıca Tepesi", "Kuzguncuk", "Çengelköy"],
  },
  {
    id: "kadikoy",
    name: "Kadıköy",
    image: "kadikoy",
    side: "Anadolu Yakası",
    tagline: "Genç, renkli ve lezzetli",
    description:
      "Çarşısı, sahaf ve kafeleri, sahil boyu yürüyüş yollarıyla Anadolu yakasının buluşma noktası.",
    highlights: ["Moda Sahili", "Haydarpaşa Garı", "Kadıköy Çarşısı", "Bağdat Caddesi"],
  },
  {
    id: "beykoz",
    name: "Beykoz",
    image: "beykoz",
    side: "Anadolu Yakası",
    tagline: "Yalılar ve yeşil vadiler",
    description:
      "Boğaz'ın en sakin kıyılarından biri. Tarihi yalılar, korular ve meşhur yoğurduyla Kanlıca burada.",
    highlights: ["Kanlıca", "Anadolu Hisarı", "Polonezköy", "Yoros Kalesi"],
  },
  {
    id: "adalar",
    name: "Adalar",
    image: "adalar",
    side: "Anadolu Yakası",
    tagline: "Şehrin içinde bir kaçış",
    description:
      "Vapurla ulaşılan, motorlu taşıt trafiğine kapalı adalar. Ahşap köşkler, çam ormanları ve bisiklet turları.",
    highlights: ["Büyükada", "Heybeliada", "Burgazada", "Kınalıada"],
  },
];

export type Food = {
  id: string;
  name: string;
  image: ImageKey;
  category: "Sokak Lezzeti" | "Ana Yemek" | "Tatlı" | "İçecek";
  where: string;
  description: string;
};

export const foods: Food[] = [
  {
    id: "balik-ekmek",
    name: "Balık Ekmek",
    image: "balikekmek",
    category: "Sokak Lezzeti",
    where: "Eminönü ve Karaköy",
    description:
      "Izgarada pişen balık, soğan ve yeşillikle yarım ekmeğin arasına girer. Haliç kıyısında, martı sesleri eşliğinde yenir.",
  },
  {
    id: "simit",
    name: "Simit",
    image: "simit",
    category: "Sokak Lezzeti",
    where: "Şehrin her köşesi",
    description:
      "Pekmeze batırılıp bol susamla kaplanan çıtır halka. Vapurda çayın yanında yenirse tadı bir başka olur.",
  },
  {
    id: "kanlica-yogurdu",
    name: "Kanlıca Yoğurdu",
    image: "yogurt",
    category: "Tatlı",
    where: "Kanlıca, Beykoz",
    description:
      "Koyu kıvamlı ve hafif ekşimsi bu yoğurt, geleneksel olarak üzerine pudra şekeri serpilerek ikram edilir.",
  },
  {
    id: "sultanahmet-koftesi",
    name: "Sultanahmet Köftesi",
    image: "kofte",
    category: "Ana Yemek",
    where: "Sultanahmet, Fatih",
    description:
      "Yüz yılı aşkın geleneği olan sade ızgara köfte. Yanında piyaz ve irmik helvasıyla servis edilir.",
  },
  {
    id: "kumpir",
    name: "Kumpir",
    image: "kumpir",
    category: "Sokak Lezzeti",
    where: "Ortaköy, Beşiktaş",
    description:
      "Fırında pişen dev patates, tereyağı ve kaşarla ezilir; üzerine onlarca çeşit malzemeden dilediğiniz eklenir.",
  },
  {
    id: "midye-dolma",
    name: "Midye Dolma",
    image: "midye",
    category: "Sokak Lezzeti",
    where: "Beşiktaş ve Kadıköy",
    description:
      "Baharatlı pilavla doldurulmuş midyeler, üzerine limon sıkılarak ayaküstü yenir. Bir tane ile kalmak zordur.",
  },
  {
    id: "baklava",
    name: "Baklava",
    image: "baklava",
    category: "Tatlı",
    where: "Karaköy",
    description:
      "İncecik açılmış kat kat yufka, bol fıstık ve şerbet. Karaköy'ün tarihi baklavacıları şehrin tatlı duraklarıdır.",
  },
  {
    id: "lokum",
    name: "Lokum",
    image: "lokum",
    category: "Tatlı",
    where: "Eminönü, Mısır Çarşısı",
    description:
      "Güllü, fıstıklı, sakızlı… Osmanlı saray mutfağından günümüze uzanan lokum, en sevilen İstanbul hediyesidir.",
  },
  {
    id: "turk-kahvesi",
    name: "Türk Kahvesi",
    image: "kahve",
    category: "İçecek",
    where: "Tarihi kahvehaneler",
    description:
      "Cezvede ağır ağır pişen köpüklü kahve. Türk kahvesi kültürü ve geleneği UNESCO'nun kültürel miras listesindedir.",
  },
  {
    id: "cay",
    name: "Tavşan Kanı Çay",
    image: "cay",
    category: "İçecek",
    where: "Boğaz kıyısındaki çay bahçeleri",
    description:
      "İnce belli bardakta, tavşan kanı renginde demli çay. İstanbul'da her sohbetin ve her manzaranın eşlikçisidir.",
  },
];
