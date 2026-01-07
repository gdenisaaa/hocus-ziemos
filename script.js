jQuery(document).ready(function ($) {
  $("[data-fancybox]").fancybox({
    touch: false,
    afterShow: function () {
      document.documentElement.classList.add("no-scroll");
    },
    afterClose: function () {
      document.documentElement.classList.remove("no-scroll");
    },
  });

  var isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  var isAndroid = /Android/i.test(navigator.userAgent);

  if (isIOS) {
    var appstoreLink = $("#appstore-link");
    var iosHref = appstoreLink.attr("href");

    // Convert to deep link only if it has an ID
    if (iosHref && iosHref.includes("apps.apple.com")) {
      appstoreLink.attr(
        "href",
        "itms-apps://" + iosHref.replace(/^https?:\/\//, "")
      );
      appstoreLink.removeAttr("target");
    }
  }

  if (isAndroid) {
    var googleLink = $("#google-link");
    var androidHref = googleLink.attr("href");

    // Extract package name from link
    if (androidHref && androidHref.includes("play.google.com")) {
      var match = androidHref.match(/id=([a-zA-Z0-9._\-]+)/);
      if (match && match[1]) {
        var packageName = match[1];
        googleLink.attr("href", "market://details?id=" + packageName);
        googleLink.removeAttr("target");
      }
    }
  }
});
