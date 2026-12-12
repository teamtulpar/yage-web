export const conferenceQuestionMaxLength = 500;
export const conferenceStart = "2026-12-15T10:00:00+03:00";

interface ConferenceSpeaker {
  id: string;
  name: string;
  initials: string;
  role: string;
  organization: string;
  session: string;
  portrait?: string;
  bio?: string;
  career: { period: string; role: string; organization: string }[];
}

export const conferenceSpeakers: ConferenceSpeaker[] = [
  {
    id: "onder-demir",
    name: "Önder Demir",
    initials: "ÖD",
    role: "Software Architect",
    organization: "Bilgi Teknolojileri ve İletişim Kurumu",
    session: "10.30",
    portrait: "/images/etkinlikler/code-and-beyond/onder-demir.png",
    bio: "2007’den bu yana kurumsal yazılım geliştirme, yazılım mimarisi ve teknik liderlik alanlarında çalışıyor. Anadolu Üniversitesinde Sınav Yazılımları Grubuna ve ortak yazılım altyapısını geliştiren ekibe liderlik etti.",
    career: [
      { period: "2007–2011", role: "Proje Mühendisi", organization: "Savronik" },
      { period: "2011–2023", role: "Yazılım Mimarı ve Grup Lideri", organization: "Anadolu Üniversitesi" },
      { period: "2023–2024", role: "Bilişim Personeli", organization: "T.C. Dışişleri Bakanlığı" },
      { period: "2025–Günümüz", role: "Mühendis", organization: "Bilgi Teknolojileri ve İletişim Kurumu" },
    ],
  },
  {
    id: "cagri-celik",
    name: "Çağrı Çelik",
    initials: "ÇÇ",
    role: "Software Director",
    organization: "AgeSA",
    session: "11.30",
    portrait: "/images/etkinlikler/code-and-beyond/cagri-celik.png",
    bio: "Kurumsal web uygulamaları ve mikroservisler üzerine çalışan bir bilgisayar mühendisi. Yazılım sistemlerinin modernizasyonu, bilgisayarlı görü ve harita servisleri projelerinde deneyimi var.",
    career: [
      { period: "2015–2016", role: "Yazılım Geliştirme Uzman Yardımcısı", organization: "Arzen Bilişim" },
      { period: "2016–2017", role: "Bilgisayar Mühendisi", organization: "Efor (Prizma)" },
      { period: "2017–2022", role: "Yazılım Geliştirme Uzmanı", organization: "EGM Siber Suçlarla Mücadele Daire Başkanlığı" },
      { period: "2022–Günümüz", role: "Yazılım Yönetmeni", organization: "AgeSA" },
    ],
  },
  {
    id: "talha-gunay",
    name: "Talha Günay",
    initials: "TG",
    role: "Cyber Security Engineer",
    organization: "ASELSAN",
    session: "13.35",
    portrait: "/images/etkinlikler/code-and-beyond/talha-gunay.png",
    bio: "2016’dan bu yana siber güvenlik alanında çalışıyor. Uzmanlık alanları arasında IoT cihazları ile web ve mobil uygulama güvenliği var. İstanbul Üniversitesi-Cerrahpaşa’daki ISTECENTER IoT laboratuvarında görev aldı.",
    career: [
      { period: "2016–2021", role: "Bilgisayar Mühendisliği Lisansı", organization: "İstanbul Üniversitesi-Cerrahpaşa" },
      { period: "2018–2022", role: "IoT Güvenlik Testleri", organization: "ISTECENTER IoT Laboratuvarı" },
      { period: "2021–2023", role: "Bilgisayar Mühendisliği Yüksek Lisans Programı", organization: "İstanbul Üniversitesi-Cerrahpaşa" },
      { period: "2022–Günümüz", role: "Siber Güvenlik Mühendisi", organization: "ASELSAN" },
    ],
  },
  {
    id: "metehan-uluocak",
    name: "Metehan Uluocak",
    initials: "MU",
    role: "Cyber Security Engineer",
    organization: "ASELSAN",
    session: "13.35",
    portrait: "/images/etkinlikler/code-and-beyond/metehan-uluocak.png",
    bio: "Ankara Üniversitesi Bilgisayar Mühendisliği mezunu. Güvenlik olaylarının analizi, tehdit istihbaratı ve güvenlik operasyonlarının Python ile otomasyonu üzerine çalışıyor.",
    career: [
      { period: "2021–2026", role: "Bilgisayar Mühendisliği Lisansı", organization: "Ankara Üniversitesi" },
      { period: "2024", role: "Siber Tehdit İstihbaratı", organization: "Ankara Üniversitesi Bilgi İşlem" },
      { period: "2025–2026", role: "Siber Güvenlik Analisti · Aday Mühendis", organization: "HAVELSAN" },
      { period: "2026–Günümüz", role: "Siber Güvenlik Analisti", organization: "ASELSAN" },
    ],
  },
];
