// The list card for a site, shared by /locations and the format pages.
import { FORMAT_LABEL, availability, energyPrice, esc, maxPowerKw, place, siteHref, siteKey, type Site } from "./live-sites";

const thumb = (s: Site) =>
  s.photos?.length ? `<img src="${esc(s.photos[0])}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : "";

export function availabilityHtml(s: Site) {
  const a = availability(s);
  if (a.kind !== "known") return `<span class="loc-av ${a.kind}"><i></i>${esc(a.label)}</span>`;
  const tone = a.available > 0 ? "open" : "busy";
  const unknown = a.unknown ? `<span class="loc-unk">${a.unknown} not reporting</span>` : "";
  return `<span class="loc-av ${tone}"><i></i>${esc(a.label)} <b>${a.available} of ${a.total}</b></span>${unknown}`;
}

export function siteCard(s: Site, opts: { showFormat?: boolean } = {}) {
  const kw = maxPowerKw(s);
  const price = s.comingSoon ? null : energyPrice(s);
  const meta = [opts.showFormat !== false && s.format ? FORMAT_LABEL[s.format] : null, kw ? `Up to ${kw} kW` : null, price].filter(Boolean);
  return `<li data-key="${esc(siteKey(s))}"><a class="loc-card" href="${siteHref(s)}">
    <span class="loc-th f-${esc(s.format ?? "none")}${s.comingSoon ? " soon" : ""}">${thumb(s)}</span>
    <span class="loc-tx"><b>${esc(s.name)}</b><span class="mut">${esc(place(s))}</span>
    ${meta.length ? `<span class="loc-meta">${meta.map(esc).join(" · ")}</span>` : ""}
    <span class="loc-avw">${availabilityHtml(s)}</span></span></a></li>`;
}
