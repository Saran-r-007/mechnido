#!/usr/bin/env python3
"""Build the two premium MECHNIDO product PDFs from HTML with Chrome headless.

Outputs:
  public/brochures/MECHNIDO-E-Loader-Product-Brief.pdf
  public/brochures/MECHNIDO-Customised-Vehicle-Solutions.pdf
"""
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public"
OUT_DIR = PUB / "brochures"
TMP = Path(tempfile.gettempdir()) / "mechnido-pdf-build"
TMP.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def uri(rel):
    return (PUB / rel).resolve().as_uri()


IMG = {
    "hero": uri("images/vehicle/e-loader-hero.webp"),
    "scene": uri("images/vehicle/e-loader-scene.webp"),
    "studio": uri("images/vehicle/e-loader-studio.webp"),
    "front": uri("images/vehicle/gallery-front.webp"),
    "rear": uri("images/vehicle/gallery-rear.webp"),
    "teal": uri("images/vehicle/colour-teal.webp"),
    "grey": uri("images/vehicle/colour-grey-orange.webp"),
    "white": uri("images/vehicle/colour-white-blue.webp"),
    "red": uri("images/vehicle/colour-red-black.webp"),
    "matte": uri("images/vehicle/colour-matte-black.webp"),
    "headlight": uri("images/vehicle/detail-headlight.webp"),
    "suspension": uri("images/vehicle/detail-suspension.webp"),
    "braking": uri("images/vehicle/detail-braking.webp"),
    "cargobed": uri("images/vehicle/detail-cargo-bed.webp"),
    "logo_dark": uri("images/mechnido-logo-transparent.png"),
    "logo_light": uri("images/mechnido-logo-light.png"),
}

CSS = r"""
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #ffffff; }
body {
  font-family: "Times New Roman", "Liberation Serif", Times, serif;
  color: #1b1b1b;
  font-kerning: normal;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.page {
  position: relative;
  width: 210mm;
  height: 296.6mm;
  overflow: hidden;
  page-break-after: always;
  background: #f6f1e7;
}
.page:last-child { page-break-after: auto; }
.page--dark { background: #0a0a0b; color: #f6f1e7; }
.page--cover { background: radial-gradient(120% 92% at 78% 16%, #22242a 0%, #0a0a0b 56%); color: #f6f1e7; }

.ph { position: absolute; top: 11mm; left: 18mm; right: 18mm; display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 3mm; border-bottom: 0.5pt solid rgba(27,27,27,.18); font-size: 8pt; letter-spacing: .16em; text-transform: uppercase; color: #6c675d; }
.page--dark .ph { border-bottom-color: rgba(246,241,231,.18); color: #b9b1a2; }
.pf { position: absolute; bottom: 10mm; left: 18mm; right: 18mm; display: flex; justify-content: space-between; padding-top: 3mm; border-top: 0.5pt solid rgba(27,27,27,.18); font-size: 8.5pt; letter-spacing: .06em; color: #6c675d; }
.page--dark .pf { border-top-color: rgba(246,241,231,.18); color: #b9b1a2; }
.content { position: absolute; top: 28mm; bottom: 20mm; left: 18mm; right: 18mm; }

.eyebrow { font-size: 8pt; letter-spacing: .24em; text-transform: uppercase; color: #a8842f; }
.page--dark .eyebrow { color: #e4c97e; }
h2.sec { font-size: 20pt; font-weight: 700; line-height: 1.12; margin: 3mm 0 4mm; }
h3.sub { font-size: 14pt; font-weight: 700; line-height: 1.2; margin: 0 0 2mm; }
p, li { font-size: 10.5pt; line-height: 1.58; }
p + p { margin-top: 2.5mm; }
.lead { font-size: 11pt; line-height: 1.6; }
.muted { color: #6c675d; }
.page--dark .muted { color: #b9b1a2; }
.caption { font-size: 9pt; font-style: italic; line-height: 1.45; color: #6c675d; }
.page--dark .caption { color: #b9b1a2; }
.rule { height: 0; border: 0; border-top: 0.6pt solid #c9a24b; margin: 5mm 0; }
.lbl { font-size: 8pt; letter-spacing: .16em; text-transform: uppercase; color: #8a8378; }
.page--dark .lbl { color: #b9b1a2; }

/* Cover */
.cover-frame { position: absolute; inset: 9mm; border: 0.6pt solid rgba(201,162,75,.55); }
.cover-frame::after { content: ""; position: absolute; inset: 2.6mm; border: 0.4pt solid rgba(201,162,75,.22); }
.cover-top { position: absolute; top: 16mm; left: 18mm; right: 18mm; display: flex; justify-content: space-between; align-items: flex-start; }
.cover-logo { width: 54mm; height: auto; }
.cover-tag { font-size: 8pt; letter-spacing: .2em; text-transform: uppercase; color: #e4c97e; text-align: right; line-height: 1.55; }
.cover-copy { position: absolute; top: 55mm; left: 18mm; width: 124mm; }
.cover-kicker { font-size: 8pt; letter-spacing: .28em; text-transform: uppercase; color: #c9a24b; }
.cover-title { font-size: 30pt; font-weight: 700; line-height: 1.0; margin: 5mm 0 3.5mm; }
.cover-title em { font-style: italic; color: #e4c97e; }
.cover-sub { font-size: 13pt; letter-spacing: .38em; text-transform: uppercase; color: #e4c97e; }
.cover-lede { width: 88mm; margin-top: 6mm; font-size: 11pt; line-height: 1.55; color: #cfc7b8; }
.cover-hero { position: absolute; right: -14mm; bottom: 29mm; width: 152mm; height: auto; filter: drop-shadow(0 16mm 14mm rgba(0,0,0,.55)); }
.cover-hero--portrait { right: -4mm; bottom: 24mm; width: 108mm; }
.cover-foot { position: absolute; left: 18mm; right: 18mm; bottom: 13mm; display: flex; justify-content: space-between; padding-top: 3mm; border-top: 0.5pt solid rgba(201,162,75,.45); font-size: 8pt; letter-spacing: .16em; text-transform: uppercase; color: #b9b1a2; }

/* At a glance */
.glance { border-top: 0.6pt solid rgba(27,27,27,.22); margin-top: 6mm; }
.glance__row { display: flex; justify-content: space-between; gap: 6mm; padding: 2.4mm 0; border-bottom: 0.5pt solid rgba(27,27,27,.14); }
.glance__row span { font-size: 8.5pt; letter-spacing: .12em; text-transform: uppercase; color: #6c675d; }
.glance__row strong { font-size: 10pt; font-weight: 700; text-align: right; max-width: 62%; }

/* Specification table */
table.spec { width: 100%; border-collapse: collapse; margin-top: 5mm; }
table.spec th { background: #0a0a0b; color: #f6f1e7; font-size: 9pt; letter-spacing: .12em; text-transform: uppercase; text-align: left; padding: 2.6mm 3mm; font-weight: 700; }
table.spec td { font-size: 10pt; padding: 2.15mm 3mm; border-bottom: 0.5pt solid rgba(27,27,27,.14); vertical-align: top; }
table.spec tr:nth-child(even) td { background: rgba(27,27,27,.035); }
table.spec td:first-child { width: 38%; color: #4a463e; }
table.spec td:last-child { font-weight: 700; }

/* Grids & figures */
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; }
.figure img { width: 100%; height: 40mm; object-fit: cover; display: block; border: 0.5pt solid rgba(27,27,27,.16); background: #fff; }
.figure--detail img { height: 30mm; }
.figure .cap { margin-top: 1.8mm; }
.split { display: grid; grid-template-columns: 1.02fr .98fr; gap: 9mm; align-items: start; margin-top: 5mm; }
.split img { width: 100%; height: 92mm; object-fit: cover; border: 0.5pt solid rgba(27,27,27,.16); }

/* Possibilities */
.poss { margin-top: 5mm; border-top: 0.6pt solid rgba(27,27,27,.22); }
.poss__item { display: grid; grid-template-columns: 14mm 1fr; gap: 5mm; padding: 4.4mm 0; border-bottom: 0.5pt solid rgba(27,27,27,.14); }
.poss__num { font-size: 16pt; font-weight: 700; color: #c9a24b; line-height: 1; }
.poss__item h3 { font-size: 12.5pt; font-weight: 700; margin-bottom: 1.4mm; }
.poss__item p { font-size: 10pt; line-height: 1.5; }
.poss__item ul { margin: 1.6mm 0 0 4mm; }
.poss__item li { font-size: 9.8pt; line-height: 1.42; }

/* Process */
.steps { margin-top: 5mm; border-top: 0.6pt solid rgba(27,27,27,.22); }
.step { display: grid; grid-template-columns: 16mm 1fr; gap: 5mm; padding: 4.2mm 0; border-bottom: 0.5pt solid rgba(27,27,27,.14); align-items: baseline; }
.step__n { font-size: 18pt; font-weight: 700; color: #c9a24b; line-height: 1; }
.step h3 { font-size: 12pt; font-weight: 700; margin-bottom: 1mm; }
.step p { font-size: 10pt; }

/* Requirements */
.req { display: grid; grid-template-columns: 1fr 1fr; gap: 0 7mm; margin-top: 5mm; }
.req__item { display: flex; gap: 3mm; padding: 3.2mm 0; border-bottom: 0.5pt solid rgba(27,27,27,.14); }
.req__item::before { content: ""; width: 2.6mm; height: 2.6mm; margin-top: 1.4mm; background: #c9a24b; flex: 0 0 auto; }
.req__item strong { display: block; font-size: 10pt; }
.req__item span { font-size: 9.5pt; color: #6c675d; }

/* Notes & quotes */
.note { margin-top: 5mm; padding: 4mm 5mm; border-left: 2.5pt solid #b0040d; background: rgba(176,4,13,.05); }
.note p { font-size: 9.5pt; line-height: 1.5; }
.quote-box { margin-top: 6mm; padding: 5mm 6mm; border-left: 2.5pt solid #c9a24b; background: rgba(201,162,75,.08); }
.quote-box p { font-size: 13pt; font-style: italic; line-height: 1.35; }
.bigquote { font-size: 24pt; font-weight: 700; line-height: 1.14; max-width: 158mm; }
.bigquote em { font-style: italic; color: #e4c97e; }

/* Contact */
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm 12mm; margin-top: 7mm; }
.contact-grid .val { font-size: 12pt; font-weight: 700; margin-top: 1.2mm; }
"""


def header(label):
    return f'<header class="ph"><span>MECHNIDO</span><span>{label}</span></header>'


def footer(page, total):
    return (
        '<footer class="pf"><span>M/S MECHNIDO · Coimbatore, Tamil Nadu, India</span>'
        f'<span>Page {page} of {total}</span></footer>'
    )


def doc1_pages():
    rows = [
        ("Model", "MECHNIDO E-Loader"),
        ("Vehicle type", "3-Wheeler Electric Cargo Loader"),
        ("Motor", "BLDC Motor – 1.5 kW (60 V)"),
        ("Battery", "LFP (Lithium Iron Phosphate) – 60 V, 100 Ah"),
        ("Top Speed", "25 – 30 kmph"),
        ("Range", "80 – 120 km per charge"),
        ("Payload Capacity", "1,500 kg (1.5 Ton)"),
        ("Vehicle Weight", "500 kg"),
        ("Gross Vehicle Weight (GVW)", "2,000 kg"),
        ("Gradeability", "≥ 12°"),
        ("Charging Time", "≈ 4 – 5 hours (with suitable charger)"),
        ("Dimensions", "2,850 mm (L) × 1,200 mm (W) × 1,750 mm (H)"),
        ("Cargo Bed Options", "3 × 4 ft & 4 × 5 ft"),
        ("Braking & Suspension", "Front drum brake & telescopic suspension"),
    ]
    trs = "".join(f"<tr><td>{k}</td><td>{v}</td></tr>" for k, v in rows)

    colours = [
        ("teal", "Teal – Yellow", "Signature Edition"),
        ("grey", "Grey – Orange", "Industrial finish"),
        ("white", "White – Blue", "Clean utility"),
        ("red", "Red – Black", "Confident accent"),
        ("matte", "Matte Black – Yellow", "Stealth finish"),
    ]
    colour_cells = "".join(
        f'<div class="figure"><img src="{IMG[k]}" alt=""><div class="cap caption"><strong>{name}</strong><br>{sub}</div></div>'
        for k, name, sub in colours
    )

    cover = f"""
<section class="page page--cover">
  <div class="cover-frame"></div>
  <div class="cover-top">
    <img class="cover-logo" src="{IMG['logo_light']}" alt="MECHNIDO">
    <div class="cover-tag">Product Document<br>Edition 2026</div>
  </div>
  <div class="cover-copy">
    <div class="cover-kicker">MECHNIDO · Electric Mobility</div>
    <h1 class="cover-title">MECHNIDO<br>E-LOADER</h1>
    <div class="cover-sub">Product Brief</div>
    <p class="cover-lede">A working vehicle for a changing city. Quiet electric operation, purposeful utility and a form that earns its place on the road.</p>
  </div>
  <img class="cover-hero" src="{IMG['hero']}" alt="MECHNIDO E-Loader">
  <div class="cover-foot"><span>3-Wheeler Electric Cargo Loader</span><span>M/S Mechnido · Coimbatore, India</span></div>
</section>
"""

    overview = f"""
<section class="page">
  {header("E-Loader / Product Brief")}
  <div class="content">
    <div class="eyebrow">01 · Overview</div>
    <h2 class="sec">A working vehicle for a changing city.</h2>
    <div class="grid-2" style="margin-top:4mm;">
      <div>
        <p class="lead">A robust, efficient and eco-friendly electric cargo vehicle, designed for campus, industrial and intra-logistics operations. The MECHNIDO E-Loader is shaped around the realities of everyday cargo movement — quiet electric operation, purposeful utility and a form that earns its place on the road.</p>
        <p class="muted">The E-Loader is the focus of MECHNIDO's electric cargo direction. Its design language is intentionally practical, and its specification is presented only where confirmed by the company.</p>
        <div class="glance">
          <div class="glance__row"><span>Legal name</span><strong>M/S MECHNIDO</strong></div>
          <div class="glance__row"><span>Established</span><strong>2018</strong></div>
          <div class="glance__row"><span>Home</span><strong>Coimbatore, Tamil Nadu, India</strong></div>
          <div class="glance__row"><span>Focus</span><strong>Electric mobility · precision engineering · education</strong></div>
          <div class="glance__row"><span>Certification</span><strong>ISO 9001:2015 mark displayed on official channels</strong></div>
          <div class="glance__row"><span>Contact</span><strong>info@mechnido.com · +91 90473 63963</strong></div>
        </div>
      </div>
      <div class="figure">
        <img src="{IMG['scene']}" alt="MECHNIDO E-Loader" style="height:78mm;">
        <div class="cap caption">E-Loader catalogue visual. Final production availability and commercial terms should be confirmed with MECHNIDO.</div>
      </div>
    </div>
  </div>
  {footer(2, 6)}
</section>
"""

    design = f"""
<section class="page">
  {header("E-Loader / Design & Engineering")}
  <div class="content">
    <div class="eyebrow">02 · Design &amp; Engineering</div>
    <h2 class="sec">Studied from every angle.</h2>
    <p class="lead" style="max-width:158mm;">Genuine MECHNIDO catalogue visuals documenting the E-Loader's exterior stance, lighting signature, suspension and cargo utility.</p>
    <div class="grid-4" style="margin-top:5mm;">
      <div class="figure"><img src="{IMG['front']}" alt=""><div class="cap caption">Cab / front</div></div>
      <div class="figure"><img src="{IMG['scene']}" alt=""><div class="cap caption">Three-quarter</div></div>
      <div class="figure"><img src="{IMG['rear']}" alt=""><div class="cap caption">Cargo / rear</div></div>
      <div class="figure"><img src="{IMG['studio']}" alt=""><div class="cap caption">Studio view</div></div>
    </div>
    <hr class="rule">
    <h3 class="sub">Component studies</h3>
    <div class="grid-4" style="margin-top:3mm;">
      <div class="figure figure--detail"><img src="{IMG['headlight']}" alt=""><div class="cap caption">LED headlight &amp; indicator</div></div>
      <div class="figure figure--detail"><img src="{IMG['suspension']}" alt=""><div class="cap caption">Front suspension</div></div>
      <div class="figure figure--detail"><img src="{IMG['braking']}" alt=""><div class="cap caption">Front drum braking</div></div>
      <div class="figure figure--detail"><img src="{IMG['cargobed']}" alt=""><div class="cap caption">Cargo bed utility</div></div>
    </div>
    <p class="caption" style="margin-top:5mm;">Catalogue photography supplied by MECHNIDO. Component details are illustrative of the approved visual reference and do not constitute a final specification.</p>
  </div>
  {footer(3, 6)}
</section>
"""

    specs = f"""
<section class="page">
  {header("E-Loader / Specifications")}
  <div class="content">
    <div class="eyebrow">03 · Specification Docket</div>
    <h2 class="sec">The facts, as confirmed.</h2>
    <p class="lead">Confirmed values from verified MECHNIDO E-Loader documentation. Figures are not final until published by MECHNIDO.</p>
    <table class="spec">
      <thead><tr><th>Parameter</th><th>Confirmed value</th></tr></thead>
      <tbody>{trs}</tbody>
    </table>
    <p class="caption" style="margin-top:4mm;">Last updated November 2026. Technical specifications compiled from verified MECHNIDO E-Loader product documentation and approved catalogue sheets.</p>
  </div>
  {footer(4, 6)}
</section>
"""

    colour_page = f"""
<section class="page">
  {header("E-Loader / Colour Variations")}
  <div class="content">
    <div class="eyebrow">04 · Colour Variations</div>
    <h2 class="sec">Five catalogue finishes.</h2>
    <p class="lead">The E-Loader colour programme as presented in the MECHNIDO catalogue.</p>
    <div class="grid-3" style="margin-top:5mm;">{colour_cells}</div>
    <div class="note"><p>Final production availability, colour accuracy and commercial terms are subject to confirmation by MECHNIDO.</p></div>
  </div>
  {footer(5, 6)}
</section>
"""

    contact = f"""
<section class="page page--dark">
  {header("E-Loader / Contact")}
  <div class="content">
    <div class="eyebrow">05 · Contact</div>
    <h2 class="sec" style="font-size:26pt;">Contact MECHNIDO.</h2>
    <p class="lead" style="max-width:150mm;">For availability, configuration and pricing information, speak with the MECHNIDO team.</p>
    <div class="contact-grid">
      <div><div class="lbl">Email</div><div class="val">info@mechnido.com</div></div>
      <div><div class="lbl">Phone</div><div class="val">+91 90473 63963</div></div>
      <div><div class="lbl">Website</div><div class="val">www.mechnido.com</div></div>
      <div><div class="lbl">Location</div><div class="val">Coimbatore, Tamil Nadu</div></div>
    </div>
    <hr class="rule">
    <div class="lbl">Registered &amp; R&amp;D address</div>
    <p style="margin-top:1.5mm;">No: 25 / 1, SF No: 112, Ranga Layout II, Nallampalyam, Ganapathy, Coimbatore, Tamil Nadu 641006</p>
    <p class="caption" style="margin-top:9mm;">This brief reflects currently confirmed product information and is intended for enquiry support. Vehicle visuals are drawn from MECHNIDO's official E-Loader catalogue. Final production availability and commercial terms should be confirmed with MECHNIDO.</p>
    <img src="{IMG['logo_light']}" style="width:48mm;margin-top:10mm;" alt="MECHNIDO">
  </div>
  {footer(6, 6)}
</section>
"""

    return [cover, overview, design, specs, colour_page, contact]


def doc2_pages():
    cover = f"""
<section class="page page--cover">
  <div class="cover-frame"></div>
  <div class="cover-top">
    <img class="cover-logo" src="{IMG['logo_light']}" alt="MECHNIDO">
    <div class="cover-tag">Solutions Document<br>Edition 2026</div>
  </div>
  <div class="cover-copy">
    <div class="cover-kicker">MECHNIDO · Engineering Approach</div>
    <h1 class="cover-title">CUSTOMISED<br>VEHICLE <em>SOLUTIONS</em></h1>
    <div class="cover-sub">Engineered Around Your Requirements</div>
    <p class="cover-lede">MECHNIDO can explore customised electric vehicle solutions based on individual customer requirements and application needs — subject to technical evaluation and approval.</p>
  </div>
  <img class="cover-hero cover-hero--portrait" src="{IMG['studio']}" alt="MECHNIDO E-Loader">
  <div class="cover-foot"><span>Customised Electric Mobility</span><span>M/S Mechnido · Coimbatore, India</span></div>
</section>
"""

    intro = f"""
<section class="page">
  {header("Customised Solutions / Introduction")}
  <div class="content">
    <div class="eyebrow">01 · Introduction</div>
    <h2 class="sec">A vehicle shaped around your work.</h2>
    <div class="split">
      <div>
        <p class="lead">MECHNIDO can explore customised electric vehicle solutions based on individual customer requirements and application needs. The E-Loader platform is a starting point: dimensions, drivetrain, energy storage, payload and body configuration can be discussed with the engineering team.</p>
        <p class="muted">Customisation at MECHNIDO is an engineering conversation, not a catalogue of guaranteed variants. Each request is reviewed against technical feasibility and approved before any configuration is proposed.</p>
        <div class="quote-box"><p>Your Requirements. Our Engineering Approach.</p></div>
      </div>
      <div class="figure">
        <img src="{IMG['scene']}" alt="MECHNIDO E-Loader" style="height:92mm;">
        <div class="cap caption">Approved E-Loader catalogue visual. Custom configurations remain subject to technical evaluation and company approval.</div>
      </div>
    </div>
  </div>
  {footer(2, 7)}
</section>
"""

    poss1 = f"""
<section class="page">
  {header("Customised Solutions / Possibilities")}
  <div class="content">
    <div class="eyebrow">02 · Customisation Possibilities</div>
    <h2 class="sec">Six areas of possibility.</h2>
    <p class="lead">Presented as potential customisation options, subject to engineering feasibility and company approval.</p>
    <div class="poss">
      <div class="poss__item">
        <div class="poss__num">01</div>
        <div>
          <h3>Vehicle Dimensions</h3>
          <p>Dimensions can be reviewed against the intended route, load and operating environment.</p>
          <ul><li>Length</li><li>Width</li><li>Height</li><li>Cargo bed dimensions</li></ul>
        </div>
      </div>
      <div class="poss__item">
        <div class="poss__num">02</div>
        <div>
          <h3>Motor Configuration</h3>
          <p>Motor power and configuration can be matched to the intended application and duty cycle.</p>
          <ul><li>Motor power requirements</li><li>Suitable motor configuration based on intended application</li></ul>
        </div>
      </div>
      <div class="poss__item">
        <div class="poss__num">03</div>
        <div>
          <h3>Battery Configuration</h3>
          <p>Battery capacity and configuration can be discussed around expected usage and operating patterns.</p>
          <ul><li>Battery capacity requirements</li><li>Battery configuration based on expected usage</li></ul>
        </div>
      </div>
    </div>
    <div class="note"><p>Every configuration is subject to technical evaluation, feasibility and approval. Not all configurations are currently available.</p></div>
  </div>
  {footer(3, 7)}
</section>
"""

    poss2 = f"""
<section class="page">
  {header("Customised Solutions / Possibilities")}
  <div class="content">
    <div class="eyebrow">02 · Customisation Possibilities</div>
    <h2 class="sec">Built around the application.</h2>
    <div class="poss">
      <div class="poss__item">
        <div class="poss__num">04</div>
        <div>
          <h3>Payload Requirements</h3>
          <p>Customer-specific load requirements can be reviewed alongside cargo body and utility needs.</p>
          <ul><li>Customer-specific load requirements</li><li>Cargo body and utility requirements</li></ul>
        </div>
      </div>
      <div class="poss__item">
        <div class="poss__num">05</div>
        <div>
          <h3>Vehicle Design</h3>
          <p>Visual and body configuration can be explored around the vehicle's working role.</p>
          <ul><li>Colour preferences</li><li>Body design</li><li>Cargo bed configuration</li><li>Application-specific modifications</li></ul>
        </div>
      </div>
      <div class="poss__item">
        <div class="poss__num">06</div>
        <div>
          <h3>Application-Based Solutions</h3>
          <p>Requirements can be framed around the environment and work the vehicle must support.</p>
          <ul><li>Industrial transportation</li><li>Commercial logistics</li><li>Agricultural applications</li><li>Other suitable business requirements</li></ul>
        </div>
      </div>
    </div>
    <div class="note"><p>MECHNIDO does not claim that every configuration is currently available. Each request is reviewed individually and confirmed only after technical evaluation, feasibility and approval.</p></div>
  </div>
  {footer(4, 7)}
</section>
"""

    process = f"""
<section class="page">
  {header("Customised Solutions / Process")}
  <div class="content">
    <div class="eyebrow">03 · How Customisation Works</div>
    <h2 class="sec">From requirement to configuration.</h2>
    <p class="lead">A clear, engineering-led process keeps every request grounded in feasibility.</p>
    <div class="steps">
      <div class="step"><div class="step__n">01</div><div><h3>Customer Shares Requirements</h3><p>Share the intended application, load, route and operating expectations.</p></div></div>
      <div class="step"><div class="step__n">02</div><div><h3>MECHNIDO Reviews the Requirements</h3><p>The team reviews the brief against the E-Loader platform and available engineering direction.</p></div></div>
      <div class="step"><div class="step__n">03</div><div><h3>Technical Feasibility Evaluation</h3><p>Each requirement is assessed for technical feasibility and engineering practicality.</p></div></div>
      <div class="step"><div class="step__n">04</div><div><h3>Customised Configuration Proposal</h3><p>A suitable configuration direction is proposed for discussion and refinement.</p></div></div>
      <div class="step"><div class="step__n">05</div><div><h3>Customer Approval</h3><p>The proposed direction is confirmed by the customer before any next steps.</p></div></div>
      <div class="step"><div class="step__n">06</div><div><h3>Manufacturing and Delivery Planning</h3><p>Any further planning follows approval and confirmation by MECHNIDO.</p></div></div>
    </div>
    <p class="caption" style="margin-top:4mm;">Manufacturing and delivery timelines are not promised until they are officially confirmed by MECHNIDO.</p>
  </div>
  {footer(5, 7)}
</section>
"""

    requirements = f"""
<section class="page">
  {header("Customised Solutions / Your Requirements")}
  <div class="content">
    <div class="eyebrow">04 · Your Requirements</div>
    <h2 class="sec">Tell us what your business needs.</h2>
    <p class="lead">Customers can share their preferred requirements. MECHNIDO will review them and propose a suitable configuration based on technical feasibility.</p>
    <div class="req">
      <div class="req__item"><div><strong>Vehicle size &amp; dimensions</strong><span>Length, width, height and cargo bed</span></div></div>
      <div class="req__item"><div><strong>Motor power requirements</strong><span>Expected duty and application</span></div></div>
      <div class="req__item"><div><strong>Battery capacity</strong><span>Expected usage and range needs</span></div></div>
      <div class="req__item"><div><strong>Payload capacity</strong><span>Typical and maximum load</span></div></div>
      <div class="req__item"><div><strong>Vehicle application</strong><span>Industrial, logistics, agricultural or other</span></div></div>
      <div class="req__item"><div><strong>Design &amp; colour preferences</strong><span>Body, finish and cargo configuration</span></div></div>
      <div class="req__item"><div><strong>Other specific requirements</strong><span>Operating environment and constraints</span></div></div>
    </div>
    <div class="quote-box"><p>Share the brief. MECHNIDO will review the requirements and propose a suitable configuration based on technical feasibility.</p></div>
  </div>
  {footer(6, 7)}
</section>
"""

    closing = f"""
<section class="page page--dark">
  {header("Customised Solutions / Contact")}
  <div class="content">
    <div class="eyebrow">05 · Closing</div>
    <div class="bigquote">Your Requirements.<br>Our <em>Engineering Approach.</em></div>
    <p class="lead" style="margin-top:6mm;max-width:150mm;">Tell us what your business needs. The MECHNIDO team will work with you to explore a suitable customised electric vehicle solution.</p>
    <hr class="rule">
    <h3 class="sub">Contact MECHNIDO</h3>
    <div class="contact-grid">
      <div><div class="lbl">Email</div><div class="val">info@mechnido.com</div></div>
      <div><div class="lbl">Phone</div><div class="val">+91 90473 63963</div></div>
      <div><div class="lbl">Website</div><div class="val">www.mechnido.com</div></div>
      <div><div class="lbl">Location</div><div class="val">Coimbatore, Tamil Nadu</div></div>
    </div>
    <p class="caption" style="margin-top:8mm;">Customisation is subject to technical evaluation, feasibility and approval. This document is intended for enquiry support and does not constitute a confirmed specification, price, warranty or delivery commitment. Vehicle visuals are drawn from MECHNIDO's official E-Loader catalogue.</p>
    <img src="{IMG['logo_light']}" style="width:48mm;margin-top:9mm;" alt="MECHNIDO">
  </div>
  {footer(7, 7)}
</section>
"""

    return [cover, intro, poss1, poss2, process, requirements, closing]


def build_html(title, pages):
    return (
        "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\">"
        f"<title>{title}</title><style>{CSS}</style></head><body>"
        + "".join(pages)
        + "</body></html>"
    )


def render_pdf(name, html):
    html_path = TMP / f"{name}.html"
    html_path.write_text(html, encoding="utf-8")
    pdf_path = TMP / f"{name}.pdf"
    if pdf_path.exists():
        pdf_path.unlink()
    cmd = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-extensions",
        "--allow-file-access-from-files",
        "--run-all-compositor-stages-before-draw",
        "--virtual-time-budget=20000",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        html_path.resolve().as_uri(),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not pdf_path.exists():
        raise SystemExit(f"Chrome did not produce {pdf_path}")
    return pdf_path


def main():
    if not Path(CHROME).exists():
        raise SystemExit(f"Chrome not found at {CHROME}")

    doc1 = render_pdf(
        "MECHNIDO-E-Loader-Product-Brief",
        build_html("MECHNIDO E-LOADER | PRODUCT BRIEF", doc1_pages()),
    )
    doc2 = render_pdf(
        "MECHNIDO-Customised-Vehicle-Solutions",
        build_html("MECHNIDO | CUSTOMISED VEHICLE SOLUTIONS", doc2_pages()),
    )

    import pymupdf as fitz

    for src, dest in [
        (doc1, OUT_DIR / "MECHNIDO-E-Loader-Product-Brief.pdf"),
        (doc2, OUT_DIR / "MECHNIDO-Customised-Vehicle-Solutions.pdf"),
    ]:
        doc = fitz.open(src)
        fonts = set()
        for page in doc:
            for f in page.get_fonts(full=True):
                fonts.add(f[3])
        print(f"{dest.name}: {doc.page_count} pages; fonts: {sorted(fonts)}")
        doc.close()
        dest.write_bytes(src.read_bytes())
        print("  ->", dest)

    print("Done.")


if __name__ == "__main__":
    main()
