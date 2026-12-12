(function () {
  var E = {
      design: "sales@ginosko.co.tz",
      branding: "sales@ginosko.co.tz",
      printing: "sales@ginosko.co.tz",
      ooh: "sales@ginosko.co.tz",
      events: "sales@ginosko.co.tz",
      "": "sales@ginosko.co.tz",
    },
    N = {
      design: "Design",
      branding: "Branding",
      printing: "Printing",
      ooh: "Out-of-Home (OOH) Advertising",
      events: "Event Management",
    },
    WA = "255669093844";
  var I = {
    design: [
      "Visual Identity Systems",
      "Graphic Design",
      "Digital & UI/UX Assets",
      "Creative Layouts",
    ],
    printing: [
      "Commercial Digital & Offset Printing",
      "Marketing Collateral",
      "Large-Format Printing",
      "Promotional Materials",
      "Event & Exhibition Branding",
    ],
    ooh: [
      "Billboard Advertising",
      "Signage Design & Fabrication",
      "Transit & Vehicle Branding",
      "Site & Point-of-Sale Branding",
      "Permits & Installation",
    ],
    events: [
      "Event Planning & Management",
      "Technical Production (AV)",
      "Venue, Furniture & D\u00e9cor",
      "Event Branding & Print",
      "Catering & Hospitality",
      "Guest & Delegate Management",
      "Travel, Logistics & Meet-and-Assist",
      "Destination & Business Missions",
      "Interpretation & Documentation",
      "Media Coverage & Reporting",
    ],
    branding: [
      "Brand Strategy & Positioning",
      "Corporate Identity Development",
      "Vision, Mission & Values Frameworks",
      "Brand Guidelines Manuals",
      "Rebranding & Brand Audits",
    ],
  };
  var f = document.getElementById("f"),
    sel = f.s,
    it = f.it,
    em = document.getElementById("em"),
    mt = document.getElementById("mailto"),
    af = document.getElementById("af"),
    afn = document.getElementById("afn");
  function up() {
    em.textContent = E[sel.value] || E[""];
    it.innerHTML =
      '<option value="">Select the item (optional)</option>' +
      (I[sel.value] || [])
        .map(function (x) {
          return "<option>" + x.replace(/&/g, "&amp;") + "</option>";
        })
        .join("");
  }
  function fromHash() {
    var h = decodeURIComponent(location.hash.slice(1)).split(":"),
      k = h[0];
    if (E[k]) {
      sel.value = k;
    }
    up();
    if (h[1]) {
      for (var n = 0; n < it.options.length; n++) {
        if (it.options[n].text === h[1]) {
          it.selectedIndex = n;
        }
      }
    }
  }
  sel.addEventListener("change", up);
  window.addEventListener("hashchange", fromHash);
  fromHash();
  af.addEventListener("change", function () {
    afn.textContent = af.files.length
      ? [].map
          .call(af.files, function (x) {
            return x.name;
          })
          .join(", ")
      : "Choose artwork files (PDF, AI, PSD, PNG, JPG)";
  });
  function text() {
    var el = f.elements,
      svc = N[sel.value] || "General enquiry",
      t =
        "Hello Ginosko Ventures,\nName: " +
        el.n.value +
        "\nEmail: " +
        el.e.value +
        "\nService: " +
        svc;
    if (it.value) t += "\nItem: " + it.value;
    if (el.w.value || el.h.value)
      t += "\nSize: " + el.w.value + " x " + el.h.value + " " + el.u.value;
    if (el.q.value) t += "\nQuantity: " + el.q.value;
    if (el.d.value) t += "\nDeadline: " + el.d.value;
    if (el.a.value) t += "\nArtwork link: " + el.a.value;
    if (af.files.length)
      t +=
        "\nArtwork files (attached in this chat): " +
        [].map
          .call(af.files, function (x) {
            return x.name;
          })
          .join(", ");
    return t + "\n\n" + el.m.value;
  }
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var u = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text());
    window.open(u, "_blank") || (window.location.href = u);
  });
  mt.addEventListener("click", function () {
    if (!f.reportValidity()) return;
    var svc = N[sel.value] || "General enquiry";
    window.location.href =
      "mailto:" +
      (E[sel.value] || E[""]) +
      "?subject=" +
      encodeURIComponent((it.value || svc) + " quote request from " + f.elements.n.value) +
      "&body=" +
      encodeURIComponent(text());
  });
})();
