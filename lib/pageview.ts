export const PAGEVIEW_ACTIVATE_EVENT = "headcanon:pageview-activate";

// Pageview reads the entire URL and document.referrer, including prefilled values.
export const PAGEVIEW_BOOTSTRAP = `
  window.addEventListener("${PAGEVIEW_ACTIVATE_EVENT}", function () {
    var location = window.location;
    if (location.hostname !== "headcanongenerator.run" || location.search ||
        /^\\/share(?:\\/|$)/.test(location.pathname) || /[=?&]/.test(location.hash) ||
        /[?]|\\/share(?:\\/|$)/.test(document.referrer) ||
        document.getElementById("headcanon-pageview-tag")) return;

    var tag = document.createElement("script");
    tag.id = "headcanon-pageview-tag";
    tag.defer = true;
    tag.setAttribute("data-domain", "headcanongenerator.run");
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://app.pageview.app/js/script.js";
    document.head.appendChild(tag);
  });
`;
