const { i18n } = require("./next-i18next.config");

const nextConfig = {
  reactStrictMode: false,
  swcMinify: false,
  i18n,
  images: {
    domains: [
      "user-images.githubusercontent.com",
      "github.com",
      "cdn.imweb.me",
    ],
  },
  compiler: {
    styledComponents: true,
  },
  // This form moved to the main site. Send every address to its booking page.
  async redirects() {
    const site = "https://www.cacaotreespa.co.kr";
    const langs = { ko: "ko", en: "en", ja: "ja", "zh-Hans": "zh", "zh-Hant": "tw" };
    const rules = [];
    for (const [from, to] of Object.entries(langs)) {
      const prefixes = from === "ko" ? ["", "/ko"] : [`/${from}`];
      const book = `${site}/${to}/booking`;
      // Korean booking form opens with the package chosen: 0 first day, 1 last day, 2 daytime
      const program = (n) => (to === "ko" ? `${book}?program=${n}` : book);
      for (const prefix of prefixes) {
        rules.push(
          { source: `${prefix}/firstday/:path*`, destination: program(0), permanent: true, locale: false },
          { source: `${prefix}/booking/arrival-massage`, destination: program(0), permanent: true, locale: false },
          { source: `${prefix}/lastday/:path*`, destination: program(1), permanent: true, locale: false },
          { source: `${prefix}/booking/departure-massage`, destination: program(1), permanent: true, locale: false },
          { source: `${prefix}/booking/daytime-massage`, destination: program(2), permanent: true, locale: false },
        );
      }
    }
    for (const [from, to] of Object.entries(langs)) {
      if (from !== "ko") rules.push({ source: `/${from}/:path*`, destination: `${site}/${to}/booking`, permanent: true, locale: false });
    }
    rules.push({ source: "/:path*", destination: `${site}/ko/booking`, permanent: true, locale: false });
    return rules;
  },
};

module.exports = nextConfig;
