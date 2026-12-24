import type { Locale } from "@/lib/locales";

export const reviewMessages: Record<Locale, {
  eyebrow: string; heading: string; intro: string;
  outOf: (n: number) => string; count: (n: number) => string;
  none: string; noneHint: string; loading: string; failed: string;
  showAll: (n: number) => string; showLess: string;
  showMore: string; replyFrom: string; readReview: (name: string) => string; reviewBy: (name: string) => string;
  writeCta: string; editCta: string; createAccount: string; accountNote: string; close: string;
  yours: string; write: string; edit: string; stars: string; text: string; textHelp: string;
  send: string; sending: string; sent: string; delete: string;
  states: Record<string, string>; errors: Record<string, string>;
}> = {
  en: {
    eyebrow: "Reviews",
    heading: "What people who use it say.",
    intro: "Reviews left with a Slate account and checked before they are published. One review per account, which you can change at any time.",
    outOf: (n) => `${n} out of 5`,
    count: (n) => (n > 1 ? `${n} published reviews` : `${n} published review`),
    none: "No review published yet.",
    noneHint: "Using SlateOS? Yours can be the first.",
    loading: "Loading reviews…",
    failed: "The reviews cannot be loaded right now. Try again in a moment.",
    showAll: (n) => `See all ${n} reviews`,
    showLess: "Show less",
    showMore: "Show more",
    replyFrom: "Reply from the Slate team",
    readReview: (name) => `Read the full review by ${name}`,
    reviewBy: (name) => `Review by ${name}`,
    writeCta: "Write a review",
    editCta: "Edit my review",
    createAccount: "Create a Slate account",
    accountNote: "You need a Slate account. Neither your email nor your IP address is kept with the review.",
    close: "Close",
    yours: "Your review:",
    write: "Write a review",
    edit: "Edit my review",
    stars: "Rating",
    text: "Your review",
    textHelp: "20 to 1000 characters. Keep it polite, no links or contact details.",
    send: "Send",
    sending: "Sending…",
    sent: "Thank you! Your review is saved.",
    delete: "Delete my review",
    states: {
      pending: "Waiting to be checked.",
      published: "Published.",
      rejected: "Refused: it does not show on the site.",
    },
    errors: {
      text: "The text must be 20 to 1000 characters long.",
      stars: "Pick a rating from 1 to 5.",
      limited: "Too many sends for now. Try again later.",
      signin: "Your session expired. Sign in again.",
      other: "Sending did not work. Try again.",
    },
  },
  uk: {
    eyebrow: "Відгуки",
    heading: "Що кажуть ті, хто користується.",
    intro: "Відгуки залишають з обліковим записом Slate, і їх перевіряють перед публікацією. Один відгук на обліковий запис, змінити його можна будь-коли.",
    outOf: (n) => `${n} з 5`,
    count: (n) => `Опублікованих відгуків: ${n}`,
    none: "Опублікованих відгуків ще немає.",
    noneHint: "Користуєтеся SlateOS? Ваш відгук може бути першим.",
    loading: "Завантаження відгуків…",
    failed: "Зараз не вдається завантажити відгуки. Спробуйте ще раз за мить.",
    showAll: (n) => `Показати всі відгуки (${n})`,
    showLess: "Показати менше",
    showMore: "Показати більше",
    replyFrom: "Відповідь Slate Team",
    readReview: (name) => `Читати весь відгук, автор: ${name}`,
    reviewBy: (name) => `Відгук, автор: ${name}`,
    writeCta: "Залишити відгук",
    editCta: "Змінити мій відгук",
    createAccount: "Створити обліковий запис Slate",
    accountNote: "Потрібен обліковий запис Slate. Ні ваша електронна адреса, ні IP-адреса не зберігаються разом із відгуком.",
    close: "Закрити",
    yours: "Ваш відгук:",
    write: "Залишити відгук",
    edit: "Змінити мій відгук",
    stars: "Оцінка",
    text: "Ваш відгук",
    textHelp: "Від 20 до 1000 символів. Ввічливо, без посилань і контактів.",
    send: "Надіслати",
    sending: "Надсилання…",
    sent: "Дякуємо! Ваш відгук збережено.",
    delete: "Видалити мій відгук",
    states: {
      pending: "Очікує на перевірку.",
      published: "Опубліковано.",
      rejected: "Відхилено: на сайті не показується.",
    },
    errors: {
      text: "Текст має містити від 20 до 1000 символів.",
      stars: "Виберіть оцінку від 1 до 5.",
      limited: "Забагато спроб. Спробуйте пізніше.",
      signin: "Ваш сеанс завершився. Увійдіть знову.",
      other: "Не вдалося надіслати. Спробуйте ще раз.",
    },
  },
};
