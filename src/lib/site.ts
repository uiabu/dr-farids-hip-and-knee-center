const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dr-farid.vercel.app"
).replace(/\/+$/, "");

export const site = {
  url: SITE_URL,
  name: "Dr. Farid's Hip & Knee Center",
  copyrightYear: "2026",
  doctor: "Dr. A.M. Farid Uddin Ahmed",
  chamber: "Hip & Knee Center BD",
  address: "167/B, Green Road, Dhanmondi, Dhaka-1209",
  phones: [{ display: "01686-640449", href: "tel:+8801686640449" }],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=167%2FB+Green+Road+Dhanmondi+Dhaka+1209",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=167%2FB+Green+Road+Dhanmondi+Dhaka+1209&output=embed",
  youtubeUrl: "https://www.youtube.com/@dr.faridshipkneecenter5128",
  socials: {
    facebook: "https://www.facebook.com/drfaridhipknee/",
    youtube: "https://www.youtube.com/channel/UCDbPIaHguW9vBf0-uyj46RA",
    x: "https://x.com/drfarid3",
    linkedin: "https://www.linkedin.com/in/dr-fu-ahmed/",
    whatsapp: "https://wa.me/8801686640449",
  },
};

export const schedule = {
  timezone: "Asia/Dhaka",
  openDays: ["Sat", "Sun", "Tue", "Wed"],
  startHour: 19,
  endHour: 22,
};
