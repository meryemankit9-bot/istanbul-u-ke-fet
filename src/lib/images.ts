// İstanbul fotoğrafları: Wikimedia Commons'tan, lisans ve yazar bilgileriyle.
import bogazAsset from "@/assets/istanbul-bogaz.jpg.asset.json";
import ayasofyaAsset from "@/assets/istanbul-ayasofya.jpg.asset.json";
import galataAsset from "@/assets/istanbul-galata.jpg.asset.json";
import kizkulesiAsset from "@/assets/istanbul-kizkulesi.jpg.asset.json";
import topkapiAsset from "@/assets/istanbul-topkapi.jpg.asset.json";
import yerebatanAsset from "@/assets/istanbul-yerebatan.jpg.asset.json";
import fatihAsset from "@/assets/istanbul-fatih.jpg.asset.json";
import beyogluAsset from "@/assets/istanbul-beyoglu.jpg.asset.json";
import besiktasAsset from "@/assets/istanbul-besiktas.jpg.asset.json";
import uskudarAsset from "@/assets/istanbul-uskudar.jpg.asset.json";
import kadikoyAsset from "@/assets/istanbul-kadikoy.jpg.asset.json";
import sariyerAsset from "@/assets/istanbul-sariyer.jpg.asset.json";
import adalarAsset from "@/assets/istanbul-adalar.jpg.asset.json";
import eyupAsset from "@/assets/istanbul-eyup.jpg.asset.json";
import beykozAsset from "@/assets/istanbul-beykoz.jpg.asset.json";
import balikekmekAsset from "@/assets/istanbul-balikekmek.jpg.asset.json";
import simitAsset from "@/assets/istanbul-simit.jpg.asset.json";
import yogurtAsset from "@/assets/istanbul-yogurt.jpg.asset.json";
import kofteAsset from "@/assets/istanbul-kofte.jpg.asset.json";
import baklavaAsset from "@/assets/istanbul-baklava.jpg.asset.json";
import kumpirAsset from "@/assets/istanbul-kumpir.jpg.asset.json";
import cayAsset from "@/assets/istanbul-cay.jpg.asset.json";
import kahveAsset from "@/assets/istanbul-kahve.jpg.asset.json";
import lokumAsset from "@/assets/istanbul-lokum.jpg.asset.json";
import midyeAsset from "@/assets/istanbul-midye.jpg.asset.json";

export const images = {
  bogaz: bogazAsset.url,
  ayasofya: ayasofyaAsset.url,
  galata: galataAsset.url,
  kizkulesi: kizkulesiAsset.url,
  topkapi: topkapiAsset.url,
  yerebatan: yerebatanAsset.url,
  fatih: fatihAsset.url,
  beyoglu: beyogluAsset.url,
  besiktas: besiktasAsset.url,
  uskudar: uskudarAsset.url,
  kadikoy: kadikoyAsset.url,
  sariyer: sariyerAsset.url,
  adalar: adalarAsset.url,
  eyup: eyupAsset.url,
  beykoz: beykozAsset.url,
  balikekmek: balikekmekAsset.url,
  simit: simitAsset.url,
  yogurt: yogurtAsset.url,
  kofte: kofteAsset.url,
  baklava: baklavaAsset.url,
  kumpir: kumpirAsset.url,
  cay: cayAsset.url,
  kahve: kahveAsset.url,
  lokum: lokumAsset.url,
  midye: midyeAsset.url,
} as const;

export type ImageKey = keyof typeof images;

export const imageCredits: { key: ImageKey; author: string; license: string; url: string }[] = [
  {
    key: "bogaz",
    author: "Huseyinakbas63",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bosphorus_Bridge_(1973)_in_Istanbul.jpg",
  },
  {
    key: "ayasofya",
    author: "Adli Wahid",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(228968325).jpeg",
  },
  {
    key: "galata",
    author: "Calistemon",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Ferry_Kaptan_Ilyas_Mert_in_front_of_the_Galata_Bridge_and_tower,_March_2024_01.jpg",
  },
  {
    key: "kizkulesi",
    author: "Jorge Franganillo",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Istanbul_K%C4%B1z_Kulesi_(54511155871)_(cropped).jpg",
  },
  {
    key: "topkapi",
    author: "Carlos Delgado",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Topkap%C4%B1_-_01.jpg",
  },
  {
    key: "yerebatan",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Cisterna_Bas%C3%ADlica,_Estambul,_Turqu%C3%ADa,_2024-09-28,_DD_58-60_HDR.jpg",
  },
  {
    key: "fatih",
    author: "Pedro Szekely from Los Angeles, USA",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Istanbul_(34223582516)_(cropped).jpg",
  },
  {
    key: "beyoglu",
    author: "Antimuonium",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Istanbul,_%C4%B0stikl%C3%A2l_Caddesi,_2023.jpg",
  },
  {
    key: "besiktas",
    author: "flowcomm",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Dolmabahce_Istanbul_Turkey.jpg",
  },
  {
    key: "uskudar",
    author: "flowcomm",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Kuleli_Military_High_School_in_April_2024.jpg",
  },
  {
    key: "kadikoy",
    author: "Starliner",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Haydarpasa_train_station_(cropped).jpg",
  },
  {
    key: "sariyer",
    author: "flowcomm",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Istanbul,_Turkey_-_53686764072.jpg",
  },
  {
    key: "adalar",
    author: "Metuboy",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:BuyukadaMainSquare.jpg",
  },
  {
    key: "eyup",
    author: "Darwinek",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:%C4%B0stanbul_5999.jpg",
  },
  {
    key: "beykoz",
    author: "Canercangul",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Denizden_Kanl%C4%B1ca.jpg",
  },
  {
    key: "balikekmek",
    author: "David Berkowitz from New York, NY, USA",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Fish_Sandwiches_-_Istanbul,_Turkey_(10582963886).jpg",
  },
  {
    key: "simit",
    author: "Wikimedia Commons katkıcısı",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Simit-2x.JPG",
  },
  {
    key: "yogurt",
    author: "Rainer Zenz",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Joghurt.jpg",
  },
  {
    key: "kofte",
    author: "Tarihi Sultanahmet Köftecisi",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Sultanahmet_K%C3%B6ftesi.jpg",
  },
  {
    key: "baklava",
    author: "Sakaman",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Baklava(1).png",
  },
  {
    key: "kumpir",
    author: "Mervat Salman",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Kumpir_-_Turkish_Cuisine.jpg",
  },
  {
    key: "cay",
    author: "henribergius",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Turkish_tea2.jpg",
  },
  {
    key: "kahve",
    author: "Eaeeae",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:T%C3%BCrk_Kahvesi_-_Bakir_Cezve.jpg",
  },
  {
    key: "lokum",
    author: "Quick fix",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:TurkishDelightDisplay.jpg",
  },
  {
    key: "midye",
    author: "Fenerli1978",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Midye_dolma_(6).JPG",
  },
];
