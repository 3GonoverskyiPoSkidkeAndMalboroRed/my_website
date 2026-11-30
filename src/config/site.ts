export interface SocialLink {
  label: string;
  url: string;
}

export const siteConfig = {
  title: "fuck-society.online",
  // Замените на свой адрес перед публикацией.
  email: "hello@fuck-society.online",
  socials: [] as SocialLink[],
  // Пример:
  // socials: [
  //   { label: "GitHub", url: "https://github.com/username" },
  //   { label: "Telegram", url: "https://t.me/username" },
  // ],
};
