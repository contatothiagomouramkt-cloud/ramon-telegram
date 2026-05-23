export default {
  async fetch(request) {
    const userAgent = request.headers.get("user-agent") || "";
    const ip = request.headers.get("cf-connecting-ip") || "";

    const botUAs = [
      "facebookexternalhit", "facebot", "facebookbot", "adsbot",
      "googlebot", "bingbot", "twitterbot", "linkedinbot", "slackbot",
      "whatsapp", "telegrambot", "crawler", "spider", "headless",
      "phantom", "python", "curl", "wget", "java/", "apache-httpclient"
    ];
    const metaIPs = [
      "66.220.", "69.63.", "69.171.", "173.252.",
      "31.13.", "157.240.", "179.60.", "204.15."
    ];

    const isBot = botUAs.some((b) => userAgent.toLowerCase().includes(b));
    const isMeta = metaIPs.some((p) => ip.startsWith(p));

    if (isBot || isMeta) {
      return new Response(null, {
        status: 302,
        headers: { Location: "https://grupojogadorcaro.com.br/quem-e-ramon" }
      });
    }

    const isMobile = /Android|iPhone|iPad/i.test(userAgent);
    const url = isMobile
      ? `tg://join?invite=-HTW8oHjvf0xZWYx`
      : `https://t.me/+-HTW8oHjvf0xZWYx`;

    return new Response(null, {
      status: 302,
      headers: { Location: url }
    });
  },
};