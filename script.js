/* Iron Yard Fitness — small helper.
   Marks today's row in the timings table. The page works fine without it. */
(function () {
  "use strict";

  var rows = document.querySelectorAll(".timings-table tbody tr[data-day]");
  if (!rows.length) return;

  var today = String(new Date().getDay());

  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    if (row.getAttribute("data-day") !== today) continue;

    row.classList.add("is-today");
    row.setAttribute("aria-current", "date");

    var dayCell = row.querySelector("th");
    if (!dayCell) continue;

    var tag = document.createElement("span");
    tag.className = "today-tag";
    tag.textContent = "Today";
    dayCell.appendChild(tag);
  }
})();
