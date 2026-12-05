export const CLARITY_PROJECT_ID = "zogx8ovyzp";
export const CLARITY_ACTIVATE_EVENT = "headcanon:clarity-activate";

export const CLARITY_BOOTSTRAP = `
  window.addEventListener("${CLARITY_ACTIVATE_EVENT}", function () {
    var location = window.location;
    if (location.hostname !== "headcanongenerator.run" || location.search ||
        /^\\/share(?:\\/|$)/.test(location.pathname) ||
        document.getElementById("headcanon-clarity-tag")) return;

    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      c[a]("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
      t=l.createElement(r);t.id="headcanon-clarity-tag";t.async=1;t.referrerPolicy="no-referrer";
      t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
      y=l.getElementById("headcanon-clarity-bootstrap");y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
  });
`;
