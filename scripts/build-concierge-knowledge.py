#!/usr/bin/env python3
"""Build js/concierge-knowledge.js from the same HTML the public pages use.

Run from the repo root:
    python3 scripts/build-concierge-knowledge.py
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "js" / "concierge-knowledge.js"

WORD_NUM = {
    "zero": 0,
    "one": 1,
    "two": 2,
    "three": 3,
    "four": 4,
    "five": 5,
    "six": 6,
    "seven": 7,
    "eight": 8,
    "nine": 9,
    "ten": 10,
    "eleven": 11,
    "twelve": 12,
    "thirteen": 13,
    "fourteen": 14,
    "fifteen": 15,
    "sixteen": 16,
    "seventeen": 17,
    "eighteen": 18,
    "nineteen": 19,
    "twenty": 20,
    "thirty": 30,
    "forty": 40,
    "fifty": 50,
    "sixty": 60,
    "seventy": 70,
    "eighty": 80,
    "ninety": 90,
    "hundred": 100,
}


def unescape(text: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", text or "")).strip()


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def first(pattern: str, text: str, flags: int = 0) -> str | None:
    m = re.search(pattern, text, flags)
    return unescape(m.group(1)) if m else None


def all_items(block: str | None) -> list[str]:
    if not block:
        return []
    return [unescape(x) for x in re.findall(r"<li>(.*?)</li>", block, re.S)]


def words_to_numbers(text: str) -> str:
    def repl(m: re.Match[str]) -> str:
        return str(WORD_NUM[m.group(0).lower()])

    return re.sub(
        r"\b(" + "|".join(sorted(WORD_NUM, key=len, reverse=True)) + r")\b",
        repl,
        text,
        flags=re.I,
    )


def digits_in_text(text: str | None) -> str | None:
    if text is None:
        return None
    return words_to_numbers(text)


def parse_guest_capacity(raw: str | None) -> dict:
    if not raw:
        return {"raw": None, "min": None, "max": None}
    text = words_to_numbers(raw.lower())
    nums = [int(n) for n in re.findall(r"\d+", text)]
    if not nums:
        return {"raw": raw, "min": None, "max": None}
    if re.search(r"\bto\b|–|-", text) and len(nums) >= 2:
        return {"raw": raw, "min": min(nums[0], nums[1]), "max": max(nums[0], nums[1])}
    n = nums[0]
    return {"raw": raw, "min": n, "max": n}


def parse_length_m(raw: str | None) -> float | None:
    if not raw:
        return None
    text = raw.lower().replace(",", "")
    m = re.search(r"(\d+(?:\.\d+)?)\s*m\b", text)
    if m:
        return float(m.group(1))
    ft = re.search(r"(\d+(?:\.\d+)?)\s*(?:ft|feet)\b", text)
    if ft:
        return round(float(ft.group(1)) * 0.3048, 2)
    return None


def cabin_count(raw: str | None) -> int | None:
    if not raw:
        return None
    text = raw.lower()
    if "no cabin" in text:
        return 0
    text = words_to_numbers(text)
    nums = [int(n) for n in re.findall(r"\d+", text)]
    if not nums:
        return None
    if "single" in raw.lower() and len(nums) >= 2:
        return nums[0] + nums[1]
    return nums[0]


def clean_public_text(raw: str | None) -> str | None:
    if not raw:
        return None
    text = re.sub(r"\s*\(brochure[^)]*\)", "", raw, flags=re.I)
    text = re.sub(r"\bbrochure p\d+\b", "", text, flags=re.I)
    return re.sub(r"\s{2,}", " ", text).strip()


def is_catamaran(group: str, model: str, typ: str, specs: str) -> bool:
    blob = " ".join([group or "", model or "", typ or "", specs or ""]).lower()
    return "catamaran" in blob or "catamarans" in blob


def parse_yacht(path: Path) -> dict:
    text = read(path)
    name = first(r'<h1 class="yacht-detail__title">(.*?)</h1>', text) or path.stem
    group = first(r'<p class="fleet-card__type">(.*?)</p>', text) or ""
    model = first(r'<p class="yacht-detail__model">(.*?)</p>', text) or ""
    specs = digits_in_text(clean_public_text(first(r'data-specs>(.*?)</p>', text, re.S) or "") or "") or ""
    facts = {
        unescape(k): digits_in_text(clean_public_text(unescape(v)) or unescape(v)) or unescape(v)
        for k, v in re.findall(
            r'<dt>(.*?)</dt><dd data-fact=".*?">(.*?)</dd>', text, re.S
        )
    }
    durations = [digits_in_text(x) or x for x in all_items(
        first(
            r"<h2>Charter durations</h2>\s*<ul class=\"yacht-list\">(.*?)</ul>",
            text,
            re.S,
        )
        and re.search(
            r"<h2>Charter durations</h2>\s*<ul class=\"yacht-list\">(.*?)</ul>",
            text,
            re.S,
        ).group(1)
    )]
    included_m = re.search(
        r'<h2>Included</h2><ul class="yacht-list">(.*?)</ul>', text, re.S
    )
    included = [digits_in_text(x) or x for x in all_items(included_m.group(1) if included_m else None)]
    note = digits_in_text(first(r'class="yacht-note">(.*?)</p>', text))
    inquiry = first(r'href="(/contact\?inquiry=[^"]+)"', text) or (
        "/contact?inquiry=" + name.replace(" ", "%20")
    )

    guests_day = parse_guest_capacity(
        facts.get("Guests day charter") or facts.get("Day capacity")
    )
    guests_night = parse_guest_capacity(facts.get("Guests overnight"))
    guests_generic = parse_guest_capacity(facts.get("Guests"))
    berths = parse_guest_capacity(facts.get("Berths"))

    maxima = [
        x["max"]
        for x in (guests_day, guests_night, guests_generic, berths)
        if x["max"] is not None
    ]
    minima = [
        x["min"]
        for x in (guests_day, guests_generic)
        if x["min"] is not None
    ]
    guests_max = max(maxima) if maxima else None
    guests_min = min(minima) if minima else None

    cabins_raw = clean_public_text(facts.get("Cabins"))
    cabins_n = cabin_count(cabins_raw)
    overnight = any("overnight" in d.lower() or "weekly" in d.lower() for d in durations)
    if guests_night["max"]:
        overnight = True
    has_cabins = cabins_n is None or cabins_n > 0
    if cabins_n == 0:
        has_cabins = False
        overnight = False

    aliases = {name, model, path.stem.replace("-", " ")}
    # Parenthetical marketing names, e.g. Princess S72 (Kati S)
    for part in re.findall(r"\(([^)]+)\)", name):
        aliases.add(part.strip())
    stripped = re.sub(r"\s*\([^)]*\)", "", name).strip()
    if stripped:
        aliases.add(stripped)

    length_raw = facts.get("Length")
    typ = facts.get("Type") or ""
    home = facts.get("Home port") or first(r'class="yacht-home">(.*?)</p>', text)

    return {
        "slug": path.stem,
        "name": name,
        "aliases": sorted({a for a in aliases if a}),
        "group": group,
        "model": model,
        "href": f"/yachts/{path.stem}.html",
        "inquiryHref": inquiry,
        "facts": facts,
        "specs": specs,
        "durations": durations,
        "included": included,
        "note": note,
        "length": length_raw,
        "lengthM": parse_length_m(length_raw) or parse_length_m(specs),
        "type": typ,
        "homePort": home,
        "cabins": cabins_raw,
        "cabinCount": cabins_n,
        "hasCabins": has_cabins,
        "overnight": overnight,
        "guestsDay": guests_day,
        "guestsOvernight": guests_night,
        "guests": guests_generic,
        "berths": facts.get("Berths"),
        "guestsMax": guests_max,
        "guestsMin": guests_min,
        "catamaran": is_catamaran(group, model, typ, specs),
        "price": "Price on request",
    }


def parse_packages(path: Path) -> dict:
    text = read(path)
    sections: dict[str, list] = {"bestSellers": [], "signature": [], "itineraries": []}
    current = None
    # Split by h2
    parts = re.split(r"<h2>(.*?)</h2>", text)
    # parts[0] preamble, then heading, body, heading, body...
    itinerary_items: list[str] = []
    intro = first(r"<h1>.*?</h1>\s*<p>(.*?)</p>", text, re.S)
    for i in range(1, len(parts), 2):
        heading = unescape(parts[i])
        body = parts[i + 1] if i + 1 < len(parts) else ""
        if heading.lower().startswith("best"):
            current = "bestSellers"
        elif heading.lower().startswith("signature"):
            current = "signature"
        elif "itinerar" in heading.lower():
            current = "itineraries"
            itinerary_items = all_items(body)
            note = first(r"<p>(.*?)</p>", body, re.S)
            sections["itineraryNote"] = note
            continue
        else:
            current = None
        if current in ("bestSellers", "signature"):
            for card in re.findall(
                r'<article class="package-card">(.*?)</article>', body, re.S
            ):
                href = first(r'href="(/yachts/[^"]+)"', card)
                title = first(r"<h3>(.*?)</h3>", card, re.S)
                paras = [unescape(p) for p in re.findall(r"<p>(.*?)</p>", card, re.S)]
                desc = digits_in_text(next((p for p in paras if p.lower() != "price on request"), "")) or ""
                sections[current].append(
                    {
                        "name": title,
                        "href": href,
                        "summary": desc,
                        "price": "Price on request",
                    }
                )
    sections["itineraries"] = itinerary_items
    sections["intro"] = intro
    sections["signatureNote"] = first(
        r"<h2>Signature</h2>\s*<p>(.*?)</p>", text, re.S
    )
    sections["bestSellersNote"] = first(
        r"<h2>Best Sellers</h2>\s*<p>(.*?)</p>", text, re.S
    )
    return sections


def parse_destinations(path: Path) -> dict:
    text = read(path)
    articles = []
    for block in re.findall(r'<article class="dest-guide">(.*?)</article>', text, re.S):
        title = first(r"<h2>(.*?)</h2>", block) or ""
        paras = [unescape(p) for p in re.findall(r"<p>(.*?)</p>", block, re.S)]
        items = all_items(block)
        articles.append({"title": title, "paragraphs": paras, "items": items})
    intro = first(r"<h1>.*?</h1>\s*<p>(.*?)</p>", text, re.S)
    return {"intro": intro, "sections": articles, "href": "/yacht-charter/destinations.html"}


def parse_extras(path: Path) -> dict:
    text = read(path)
    items = []
    for block in re.findall(r'<article class="package-card">(.*?)</article>', text, re.S):
        title = first(r"<h2>(.*?)</h2>", block) or first(r"<h3>(.*?)</h3>", block) or ""
        paras = [unescape(p) for p in re.findall(r"<p>(.*?)</p>", block, re.S)]
        lis = all_items(block)
        items.append({"title": title, "paragraphs": paras, "items": lis})
    intro = first(r"<h1>.*?</h1>\s*<p>(.*?)</p>", text, re.S)
    return {"intro": intro, "items": items, "href": "/yacht-charter/extras.html"}


def parse_booking(path: Path) -> dict:
    text = read(path)
    main = first(r'<section class="editorial-page">(.*?)</section>', text, re.S) or text
    # first() strips tags; re-parse headings from original
    intro = first(
        r"<h1>Booking &amp; terms</h1>\s*<p>(.*?)</p>", text, re.S
    ) or first(r"<h1>.*?</h1>\s*<p>(.*?)</p>", text, re.S)
    sections = []
    parts = re.split(r"<h2>(.*?)</h2>", text)
    for i in range(1, len(parts), 2):
        heading = unescape(parts[i])
        body = parts[i + 1]
        paras = [unescape(p) for p in re.findall(r"<p>(.*?)</p>", body, re.S)]
        paras = [p for p in paras if p and p.lower() != "inquire"]
        if heading:
            sections.append({"title": heading, "paragraphs": paras})
    return {
        "intro": intro,
        "sections": sections,
        "href": "/yacht-charter/booking.html",
    }


def parse_simple_service(path: Path, key: str) -> dict:
    text = read(path)
    title = first(r'<h1 class="sub-hero__title">(.*?)</h1>', text)
    desc = first(r'<p class="sub-hero__desc">(.*?)</p>', text)
    gallery = [
        unescape(x)
        for x in re.findall(r'<p class="gallery-section__sub">(.*?)</p>', text, re.S)
    ]
    manifesto = first(r'data-word-reveal>(.*?)</p>', text)
    href = {
        "aviation": "/aviation",
        "cars": "/luxury-cars",
        "yacht": "/yacht-charter",
    }.get(key, "/")
    return {
        "title": title,
        "description": desc,
        "gallery": gallery,
        "manifesto": manifesto,
        "href": href,
    }


def parse_contact(path: Path) -> dict:
    text = read(path)
    email = first(r'href="mailto:([^"]+)"', text) or "tlcgcoltd@gmail.com"
    wa = first(r'href="(https://wa\.me/[^"]+)"', text)
    areas = first(
        r"OPERATING AREAS</span>\s*<span class=\"contact-info__value\">(.*?)</span>",
        text,
        re.S,
    )
    return {
        "email": email.lower(),
        "whatsapp": wa,
        "areas": areas.replace("&middot;", "·") if areas else "Phuket · Bangkok · Pattaya · Hua Hin",
        "href": "/contact",
        "instagram": "https://www.instagram.com/theleveragecoastgroup/",
        "youtube": "https://www.youtube.com/@Theleveragecoastgroup",
    }


def attach_package_aliases(vessels: list[dict], packages: dict) -> None:
    by_href = {v["href"]: v for v in vessels}
    by_name = {v["name"].lower(): v for v in vessels}
    for collection in ("bestSellers", "signature"):
        for item in packages.get(collection, []):
            vessel = None
            if item.get("href"):
                vessel = by_href.get(item["href"])
            if not vessel and item.get("name"):
                vessel = by_name.get(item["name"].lower())
            if vessel and item.get("name"):
                aliases = set(vessel["aliases"])
                aliases.add(item["name"])
                vessel["aliases"] = sorted(aliases)
                vessel.setdefault("packageNotes", []).append(
                    {
                        "collection": collection,
                        "summary": item.get("summary"),
                    }
                )


def main() -> None:
    vessels = [parse_yacht(p) for p in sorted((ROOT / "yachts").glob("*.html"))]
    packages = parse_packages(ROOT / "yacht-charter" / "packages.html")
    attach_package_aliases(vessels, packages)
    knowledge = {
        "generatedFrom": "yacht pages, packages, destinations, extras, booking, aviation, cars, contact",
        "vesselCount": len(vessels),
        "vessels": vessels,
        "packages": packages,
        "destinations": parse_destinations(ROOT / "yacht-charter" / "destinations.html"),
        "extras": parse_extras(ROOT / "yacht-charter" / "extras.html"),
        "booking": parse_booking(ROOT / "yacht-charter" / "booking.html"),
        "services": {
            "yacht": parse_simple_service(ROOT / "yacht-charter" / "index.html", "yacht"),
            "aviation": parse_simple_service(ROOT / "aviation" / "index.html", "aviation"),
            "cars": parse_simple_service(ROOT / "luxury-cars" / "index.html", "cars"),
        },
        "contact": parse_contact(ROOT / "contact" / "index.html"),
        "company": "The Leverage Coast Group",
        "fleetHref": "/yacht-charter/fleet.html",
        "packagesHref": "/yacht-charter/packages.html",
    }
    payload = json.dumps(knowledge, ensure_ascii=False, indent=2)
    OUT.write_text(
        "/* Generated by scripts/build-concierge-knowledge.py — do not edit by hand. */\n"
        "window.LC_KNOWLEDGE = "
        + payload
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUT} ({len(vessels)} vessels)")


if __name__ == "__main__":
    main()
