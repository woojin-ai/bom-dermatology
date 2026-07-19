import { studio } from "@/lib/content";

export function buildSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: studio.nameKo,
    alternateName: studio.name,
    medicalSpecialty: "Dermatologic",
    // 배포 도메인이 정해지면 실제 절대경로로 교체하세요.
    image: "https://example.com/images/hero-poster.png",
    telephone: studio.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: studio.address,
      addressLocality: "서울 강남구",
      addressCountry: "KR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "15:00",
      },
    ],
  };
}
