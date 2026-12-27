export type FaqVisualItem = {
  image: string;
  objectPosition: string;
  backdropClass?: string;
};

/**
 * Contextual real medical photographs paired 1-to-1 with `dict.faq.items`.
 */
export const faqVisuals: FaqVisualItem[] = [
  {
    image: "/images/home/treatment-journey/treatment-plan.png",
    objectPosition: "object-top",
  },
  {
    image: "/images/home/treatment-journey/diagnosis.png",
    objectPosition: "object-center",
  },
  {
    image: "/images/home/treatment-journey/book-appointment.png",
    objectPosition: "object-center",
  },
  {
    image: "/images/home/treatment-journey/consultation.png",
    objectPosition: "object-top",
  },
  {
    image: "/images/home/treatment-journey/recovery.png",
    objectPosition: "object-top",
  },
  {
    image: "/images/home/doctor.png",
    objectPosition: "object-top",
    backdropClass: "bg-gradient-to-b from-primary-50 to-primary-100/85",
  },
];
