document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-offer-placement]");
  if (!link || typeof window.ym !== "function") return;

  const block = link.closest("header, section, footer, main");
  const placement = link.dataset.offerPlacement || block?.id ||
    block?.classList[0] || block?.tagName.toLowerCase() || "page";
  const path = location.pathname;
  window.ym(115021761, "reachGoal", "partner_click", { placement, path });
  window.ym(115021761, "params", { partner_click: { [path]: placement } });
});
