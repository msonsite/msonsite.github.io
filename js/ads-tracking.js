/* ==========================================================================
   Google Ads conversiemeting met Consent Mode v2 (M&S Onsite)
   - Laadt de Google-tag pas NA toestemming via de cookiebanner.
   - Meet klikken op telefoon, WhatsApp en e-mail als conversie.
   ========================================================================== */
(function () {
  var ADS_ID = "AW-18560079741";
  var CONVERSIONS = {
    tel: ADS_ID + "/2lO5CICW9NMdEP2ukZJF",      // Website - Bellen
    whatsapp: ADS_ID + "/ZAVvCNWX9NMdEP2ukZJF", // Website - WhatsApp
    mail: ADS_ID + "/E2W_CNiX9NMdEP2ukZJF"      // Website - Mail
  };
  var CONSENT_KEY = "ms_onsite_cookie_consent";

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Standaard: alles geweigerd tot de bezoeker toestemming geeft.
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500
  });

  var loaded = false;

  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", ADS_ID);
  }

  function grant() {
    gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "denied",
      analytics_storage: "granted"
    });
    loadTag();
  }

  function deny() {
    gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied"
    });
  }

  // Aangeroepen door de cookiebanner in main.js.
  window.msConsent = { grant: grant, deny: deny };

  if (readConsent() === "accepted") grant();

  function conversionFor(href) {
    if (!href) return null;
    if (href.indexOf("tel:") === 0) return CONVERSIONS.tel;
    if (href.indexOf("mailto:") === 0) return CONVERSIONS.mail;
    if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)\//.test(href)) return CONVERSIONS.whatsapp;
    return null;
  }

  // Klikmeting: werkt voor alle huidige en toekomstige contactlinks.
  document.addEventListener("click", function (e) {
    if (!loaded) return;
    var link = e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    var sendTo = conversionFor(link.getAttribute("href"));
    if (!sendTo) return;
    gtag("event", "conversion", { send_to: sendTo, transport_type: "beacon" });
  }, true);
})();
