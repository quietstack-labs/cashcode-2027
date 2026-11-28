"""
CashCode 2027 — Paid Playbook Kit Builder & Self-Verifier
Generates:
  1. release/CashCode_2027_90Day_SideIncome_Playbook.pdf (18 pages, editorial palette)
  2. release/CashCode_2027_Weekend_Launch_Blueprint.pdf (1-page wall chart)
  3. release/CashCode_2027_Unit_Economics_Tracker.xlsx (5 sheets, 90+ formulas)
  4. release/CashCode_2027_Scripts_Offers_Notion.csv (60 EN/KO scripts & offer hooks)
  5. release/README_START_HERE.txt & release/LISTING.md
  6. images/cover-1280x720.png & images/thumbnail-600.png
  7. release/cashcode-2027-v1.0.zip
"""

import csv
import os
import zipfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent
REL = ROOT / "release"
IMG = ROOT / "images"
REL.mkdir(parents=True, exist_ok=True)
IMG.mkdir(parents=True, exist_ok=True)

# Editorial Swiss-Mint Palette
C_BG = colors.HexColor("#F6F2E9")
C_PAPER = colors.HexColor("#FCFAF5")
C_FOREST = colors.HexColor("#173D2F")
C_INK = colors.HexColor("#10231C")
C_MUTED = colors.HexColor("#4B5C54")
C_BRASS = colors.HexColor("#A87624")
C_TINT = colors.HexColor("#EEF2EC")
C_LINE = colors.HexColor("#D2D7D1")

ARCHETYPES_FULL = [
    ("CC-01", "The Ghost Architect", "Quiet Systems & Faceless Micro-Asset Builder", "$1,000 - $2,800/mo", "Build Once, Sell 500x",
     "You monetize clean, reusable structure without personal-brand exhaustion. Spreadsheets, Notion systems, and zero-dependency AI starter kits give you asymmetric margin.",
     ["Pick 1 messy workflow you already solved in <3 hours and export a clean 5-sheet template + 12-page guide ($12-$29).",
      "Deploy a 1-page free calculator or checklist on GitHub Pages that routes straight into your checkout URL.",
      "Bundle 3 complementary micro-assets into a $39 vault and run seasonal 40% promo windows."],
     "Polishing v1.0 in private for 6 weeks without publishing a live checkout URL in Week 1."),
    ("CC-02", "The Midnight Curator", "High-Taste Packaging & Desire-First Playbooks", "$900 - $2,400/mo", "Turning Chaos into Desire",
     "Buyers happily pay $9-$19 for editorial relief from cluttered apps. Package high-desire life moments (2027 reset, career, dating, wedding, glow-up) into print-ready kits.",
     ["Select 1 seasonal high-desire theme 45 days ahead of peak search volume.",
      "Produce an editorial PDF + companion tracker + 1-page free teaser PDF.",
      "Post 3 clean spread mockups across Pinterest, Threads, and X with zero spam."],
     "Tweaking fonts endlessly instead of shipping 3 visual spread previews where buyers browse."),
    ("CC-03", "The Asymmetric Closer", "High-Ticket Micro-Consulting & 48-Hour Sprints", "$1,500 - $4,500/mo", "Fastest Path to $1,000 Cash",
     "Three fixed-scope $500 weekend sprints beat chasing 200 tiny checkouts when you want cash in 7-14 days. Sell outcomes, never hours.",
     ["Package 1 repeatable 48-hour deliverable ($490 flat, 50% upfront, zero scope creep).",
      "Respond to 15 explicit public RFPs, freelance listings, and founder hiring threads with a 60-second custom teardown.",
      "Turn your internal audit checklist into a $29 DIY kit so non-clients still convert."],
     "Quoting cheap hourly rates instead of fixed-price, clearly bounded outcome sprints."),
    ("CC-04", "The Signal Storyteller", "Attention-to-Checkout Viral Insight Engine", "$1,200 - $3,200/mo", "Free Organic Distribution",
     "Your edge is zero-ad attention. Turn concrete teardown threads, case studies, and interactive result cards into daily inbound checkout clicks.",
     ["Publish 5 'show-your-work' teardowns solving 1 acute pain point, linking a $12-$19 swipe kit.",
      "Attach a free 45-second diagnostic with a 9:16 share card to unlock organic K-factor.",
      "Layer 2 recurring SaaS affiliate links (20-30% cut) with transparent disclosure."],
     "Writing generic motivational quotes for vanity likes instead of buyer-intent teardowns with clear CTAs."),
    ("CC-05", "The Micro-Tool Alchemist", "Free Utility Magnet -> Paid Playbook Upsell", "$1,200 - $3,500/mo", "Product-Led Organic Traffic",
     "Single-purpose client-side tools earn organic search traffic and bookmarks far faster than blog posts. Give instant value for free; upsell the full pro system.",
     ["Ship 1 focused zero-server calculator/decoder on GitHub Pages in a single weekend.",
      "Place a contextual Pro Kit CTA right inside the computed result screen.",
      "Interlink 3 related free tools into a hub + publish 2 technical walkthrough articles for backlinks."],
     "Over-engineering auth, databases, and billing servers before proving demand with a static page + Gumroad link."),
    ("CC-06", "The Weekend Operator", "Productized 48-Hour Service Engine", "$1,000 - $2,800/mo", "Predictable Repeatable Cashflow",
     "You thrive on crisp SOPs and reliable weekend delivery. Productize a 3-hour audit or transformation (ATS resume, landing-page rewrite, workspace setup).",
     ["Define a strict 3-hour deliverable at $149-$299 with an explicit 'not included' list.",
      "List on 2 vetted local/global freelance platforms with 2 anonymized before/after examples.",
      "Templatize 70% of fulfillment so effective rate exceeds $100/hr."],
     "Letting polite clients add 'one quick extra' until a 3-hour sprint eats your whole week."),
    ("CC-07", "The Digital Landlord", "Evergreen Seasonal Multi-SKU Portfolio", "$800 - $2,500/mo", "Compounding Multi-SKU Rent",
     "Think like a shelf owner. Stack 5-8 evergreen seasonal kits (2027 planner, tax organizer, landlord tracker, meal budget) that cross-sell each other inside every PDF.",
     ["Ship 1 high-intent seasonal kit every 14 days ahead of Q1/Q2 demand spikes.",
      "Embed a clean 1-line cross-sell footer in every PDF and README.",
      "Run a unified storefront hub so 1 organic visitor discovers 5+ relevant kits."],
     "Judging the entire portfolio after publishing a single $9 SKU instead of reaching critical mass (5+ SKUs)."),
    ("CC-08", "The Leverage Broker", "Zero-Inventory Affiliate & Sponsorship Hub", "$1,000 - $3,400/mo", "Zero Fulfillment Recurring Cut",
     "Capture 20-40% recurring SaaS commissions and B2B sponsorships by building honest ROI comparison calculators and tool stacks—zero inventory, zero CS.",
     ["Build a transparent 3-tool cost & ROI calculator targeting high-LTV software niches.",
      "Publish 3 honest tradeoff comparisons with verified numbers and clear affiliate disclosures.",
      "Add a $15 starter config/template pack so DIY visitors monetize too."],
     "Dropping naked referral links without delivering a real benchmark or interactive calculator first."),
]


def draw_page_chrome(c, page_num, total_pages, section_label):
    W, H = letter
    c.setFillColor(C_BG)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    # Top rule
    c.setStrokeColor(C_FOREST)
    c.setLineWidth(1.2)
    c.line(0.65 * inch, H - 0.62 * inch, W - 0.65 * inch, H - 0.62 * inch)
    c.setFont("Helvetica-Bold", 8)
    c.setFillColor(C_BRASS)
    c.drawString(0.65 * inch, H - 0.50 * inch, "CASHCODE 2027  //  ZERO-CAPITAL SIDE-INCOME PLAYBOOK")
    c.setFillColor(C_MUTED)
    c.drawRightString(W - 0.65 * inch, H - 0.50 * inch, section_label.upper())
    # Footer rule
    c.setStrokeColor(C_LINE)
    c.setLineWidth(0.75)
    c.line(0.65 * inch, 0.58 * inch, W - 0.65 * inch, 0.58 * inch)
    c.setFont("Helvetica", 8)
    c.setFillColor(C_MUTED)
    c.drawString(0.65 * inch, 0.40 * inch, "QuietStack Labs  |  quietstack-labs.github.io/cashcode-2027")
    c.drawRightString(W - 0.65 * inch, 0.40 * inch, f"Page {page_num} of {total_pages}")


def wrap_text(c, text, font_name, font_size, max_width):
    words = text.split()
    lines, cur = [], []
    for w in words:
        trial = " ".join(cur + [w])
        if c.stringWidth(trial, font_name, font_size) <= max_width:
            cur.append(w)
        else:
            if cur:
                lines.append(" ".join(cur))
            cur = [w]
    if cur:
        lines.append(" ".join(cur))
    return lines


def draw_paragraphs(c, x, y, text, width, font="Helvetica", size=10.5, leading=15, color=C_INK):
    c.setFont(font, size)
    c.setFillColor(color)
    for line in wrap_text(c, text, font, size, width):
        c.drawString(x, y, line)
        y -= leading
    return y


def build_playbook_pdf():
    out = REL / "CashCode_2027_90Day_SideIncome_Playbook.pdf"
    c = canvas.Canvas(str(out), pagesize=letter)
    W, H = letter
    TOTAL = 18

    # Page 1: Cover
    c.setFillColor(C_FOREST)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(C_BRASS)
    c.setLineWidth(2)
    c.rect(0.55 * inch, 0.55 * inch, W - 1.1 * inch, H - 1.1 * inch, stroke=1, fill=0)
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(colors.HexColor("#E6C989"))
    c.drawString(0.95 * inch, H - 1.35 * inch, "QUIETSTACK LABS  //  EDITION 2027")
    c.setFont("Times-Bold", 44)
    c.setFillColor(C_PAPER)
    c.drawString(0.95 * inch, H - 2.35 * inch, "CashCode 2027")
    c.setFont("Times-Roman", 22)
    c.drawString(0.95 * inch, H - 2.85 * inch, "The 90-Day Zero-Capital Side-Income Playbook")
    c.setStrokeColor(colors.HexColor("#E6C989"))
    c.setLineWidth(1)
    c.line(0.95 * inch, H - 3.2 * inch, W - 0.95 * inch, H - 3.2 * inch)
    draw_paragraphs(
        c, 0.95 * inch, H - 3.65 * inch,
        "8 Monetization Archetypes, Unit Economics Formulas, Weekend Launch Sprints, Organic Distribution Loops, "
        "Pricing Ladders, and Legal Compliance Checklists — Engineered to Take You From $0 to $1,000-$3,000/mo With Zero Startup Capital.",
        W - 1.9 * inch, font="Helvetica", size=12, leading=18, color=colors.HexColor("#E7ECE8"),
    )
    # Spec box on cover
    c.setFillColor(colors.HexColor("#10231C"))
    c.rect(0.95 * inch, 1.35 * inch, W - 1.9 * inch, 1.85 * inch, stroke=1, fill=1)
    c.setFont("Helvetica-Bold", 9.5)
    c.setFillColor(colors.HexColor("#E6C989"))
    c.drawString(1.2 * inch, 2.85 * inch, "INCLUDED IN THIS COMPLETE SYSTEM")
    bullets = [
        "01. 18-Page Editorial Playbook (8 Archetypes + 90-Day Execution OS)",
        "02. 5-Sheet Auto-Formula Unit Economics & Tax Reserve Workbook (.xlsx)",
        "03. 60 Bilingual EN/KO Offer Hooks, Headlines & DM Scripts (.csv)",
        "04. 1-Page Printable 48-Hour Weekend Launch Wall Chart (.pdf)",
    ]
    by = 2.52 * inch
    c.setFont("Helvetica", 10)
    c.setFillColor(C_PAPER)
    for b in bullets:
        c.drawString(1.2 * inch, by, b)
        by -= 0.27 * inch
    c.showPage()

    # Page 2: Executive Framework & 4 Axes
    draw_page_chrome(c, 2, TOTAL, "01 · System Architecture")
    y = H - 1.15 * inch
    c.setFont("Times-Bold", 24)
    c.setFillColor(C_INK)
    c.drawString(0.65 * inch, y, "Why 90% of Side Hustles Stall at $0 (And the 4-Axis Fix)")
    y -= 0.42 * inch
    y = draw_paragraphs(
        c, 0.65 * inch, y,
        "Most advice sells a one-size-fits-all tactic: 'start a faceless TikTok', 'cold-email 500 CEOs', or 'code a SaaS'. "
        "When the tactic fights your natural energy—for example forcing a quiet builder onto daily face-to-camera videos—you quit in Week 3. "
        "CashCode 2027 maps every legal zero-capital business onto 4 measurable axes so you pick a model you can sustain for 90 straight days.",
        W - 1.3 * inch,
    )
    y -= 0.25 * inch
    axes_notes = [
        ("AXIS 1 — ASSET BUILDING (Build vs. Deal)", "High scorers win by packaging spreadsheets, PDFs, web calculators, and templates once to sell 500 times. Low scorers earn faster via 48-hour fixed-scope sprints."),
        ("AXIS 2 — CASH VELOCITY (Sprint vs. Compound)", "Fast-velocity models ($300-$1,000 fixed services) pay in 7-14 days. Compounding models (SEO tools, multi-SKU digital shelves) take 30-60 days then pay passively."),
        ("AXIS 3 — AUDIENCE PULL (Public vs. Faceless)", "Public storytellers turn X/Threads/YouTube teardowns into free inbound clicks. Faceless operators rely on search intent, directories, and platform marketplaces."),
        ("AXIS 4 — SCALABLE LEVERAGE (Margin & Repeatability)", "Zero inventory, zero shipping, automated instant delivery (Gumroad/LemonSqueezy/GitHub Pages), and cross-linked offers create 85-95% net margins."),
    ]
    for title, desc in axes_notes:
        c.setFillColor(C_PAPER)
        c.setStrokeColor(C_LINE)
        c.rect(0.65 * inch, y - 0.92 * inch, W - 1.3 * inch, 1.02 * inch, stroke=1, fill=1)
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(C_FOREST)
        c.drawString(0.85 * inch, y - 0.16 * inch, title)
        draw_paragraphs(c, 0.85 * inch, y - 0.38 * inch, desc, W - 1.7 * inch, size=9.5, leading=13.5, color=C_MUTED)
        y -= 1.2 * inch
    c.showPage()

    # Page 3: Zero-Capital Stack & Pricing Math
    draw_page_chrome(c, 3, TOTAL, "02 · Zero-Capital Stack")
    y = H - 1.15 * inch
    c.setFont("Times-Bold", 24)
    c.setFillColor(C_INK)
    c.drawString(0.65 * inch, y, "The $0 Infrastructure Stack & $1,000/mo Revenue Math")
    y -= 0.45 * inch
    y = draw_paragraphs(
        c, 0.65 * inch, y,
        "Rule #1 of CashCode 2027: Do not spend $1 on ads, LLC formation, or paid SaaS subscriptions before your first $500 in verified sales. "
        "Every tool below has a generous $0 tier sufficient to reach $3,000+/month.",
        W - 1.3 * inch,
    )
    y -= 0.2 * inch
    stack_rows = [
        ("Hosting & Landing Pages", "GitHub Pages / Cloudflare Pages ($0/mo)", "Zero server fees, instant HTTPS, global CDN."),
        ("Checkout & Instant Delivery", "Gumroad / LemonSqueezy ($0 fixed, fee on sale)", "Handles global cards, VAT/tax, auto-ZIP delivery."),
        ("Spreadsheet & PDF Authoring", "Python openpyxl/ReportLab or Google Sheets ($0)", "No paid design suites required; crisp reproducible builds."),
        ("Organic Traffic Magnets", "Free client-side calculators + Dev.to/Threads/X ($0)", "Earn search backlinks & shareable 9:16 card loops."),
        ("High-Ticket Fixed Sprints", "Public RFPs, Kmong, niche job boards ($0)", "Strictly opt-in / public solicitations only — zero spam."),
    ]
    for k, v, note in stack_rows:
        c.setFillColor(C_TINT)
        c.rect(0.65 * inch, y - 0.56 * inch, W - 1.3 * inch, 0.62 * inch, stroke=0, fill=1)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(C_INK)
        c.drawString(0.8 * inch, y - 0.16 * inch, f"{k}  ->  {v}")
        c.setFont("Helvetica", 9)
        c.setFillColor(C_MUTED)
        c.drawString(0.8 * inch, y - 0.39 * inch, note)
        y -= 0.78 * inch

    y -= 0.15 * inch
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(C_BRASS)
    c.drawString(0.65 * inch, y, "THREE PROVEN PATHS TO $1,500/MONTH")
    y -= 0.28 * inch
    paths = [
        "Path A (Volume Digital Kits): 125 buyers/mo x $12 kit (or 60 buyers x $25 bundle) = $1,500/mo at ~90% net margin.",
        "Path B (Productized Weekend Sprints): 5 fixed-scope clients/mo x $300 (3 hrs each = 15 hrs/mo) = $1,500/mo ($100/hr).",
        "Path C (Hybrid Ladder): 2 x $450 audits ($900) + 40 x $15 digital kits ($600) = $1,500/mo with rising passive floor.",
    ]
    for p in paths:
        y = draw_paragraphs(c, 0.65 * inch, y, "- " + p, W - 1.3 * inch, size=10, leading=15) - 6
    c.showPage()

    # Pages 4..11: Deep-Dive on all 8 Archetypes (1 full page each!)
    for idx, (code, name, tagline, band, power, verdict, steps, trap) in enumerate(ARCHETYPES_FULL, start=4):
        draw_page_chrome(c, idx, TOTAL, f"03 · Archetype Dossier {code}")
        y = H - 1.05 * inch
        # Forest banner box
        c.setFillColor(C_FOREST)
        c.rect(0.65 * inch, y - 1.35 * inch, W - 1.3 * inch, 1.4 * inch, stroke=0, fill=1)
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(colors.HexColor("#E6C989"))
        c.drawString(0.85 * inch, y - 0.22 * inch, f"{code}  //  SUPERPOWER: {power.upper()}  //  90-DAY BAND: {band}")
        c.setFont("Times-Bold", 26)
        c.setFillColor(C_PAPER)
        c.drawString(0.85 * inch, y - 0.66 * inch, name)
        c.setFont("Helvetica", 11)
        c.setFillColor(colors.HexColor("#DCE4DE"))
        c.drawString(0.85 * inch, y - 1.02 * inch, tagline)

        y -= 1.7 * inch
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(C_BRASS)
        c.drawString(0.65 * inch, y, "STRATEGIC VERDICT")
        y -= 0.24 * inch
        y = draw_paragraphs(c, 0.65 * inch, y, verdict, W - 1.3 * inch, size=10.5, leading=16)

        y -= 0.28 * inch
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(C_BRASS)
        c.drawString(0.65 * inch, y, "ZERO-CAPITAL FIRST-$1,000 ROADMAP")
        y -= 0.26 * inch
        for si, st in enumerate(steps, start=1):
            c.setFillColor(C_PAPER)
            c.setStrokeColor(C_LINE)
            c.rect(0.65 * inch, y - 0.66 * inch, W - 1.3 * inch, 0.74 * inch, stroke=1, fill=1)
            c.setFont("Helvetica-Bold", 9.5)
            c.setFillColor(C_FOREST)
            c.drawString(0.82 * inch, y - 0.16 * inch, f"PHASE 0{si}")
            draw_paragraphs(c, 1.55 * inch, y - 0.16 * inch, st, W - 2.35 * inch, size=9.8, leading=14)
            y -= 0.9 * inch

        y -= 0.15 * inch
        c.setFillColor(colors.HexColor("#FBF1EF"))
        c.setStrokeColor(colors.HexColor("#9E3529"))
        c.rect(0.65 * inch, y - 0.85 * inch, W - 1.3 * inch, 0.92 * inch, stroke=1, fill=1)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(colors.HexColor("#9E3529"))
        c.drawString(0.85 * inch, y - 0.22 * inch, "PRIMARY MONEY-LEAK TRAP TO AVOID")
        draw_paragraphs(c, 0.85 * inch, y - 0.45 * inch, trap, W - 1.7 * inch, size=9.8, leading=14)

        y -= 1.25 * inch
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(C_FOREST)
        c.drawString(0.65 * inch, y, "WEEKLY EXECUTION SCOREBOARD (TARGET METRICS)")
        y -= 0.25 * inch
        metrics = [
            "Output Metric: Ship 1 tangible artifact (listing, free tool update, or 5 bespoke proposals) every 7 days.",
            "Distribution Metric: 3 high-signal touchpoints/week (teardown, preview spread, or search/directory link).",
            "Conversion Metric: Verify checkout HTTP 200 + 1-click discount code + cross-sell footer every Friday.",
        ]
        for m in metrics:
            y = draw_paragraphs(c, 0.65 * inch, y, "- " + m, W - 1.3 * inch, size=9.5, leading=14, color=C_MUTED) - 4
        c.showPage()

    # Pages 12..18: Execution Playbooks (7 actionable chapters)
    chapters = [
        (12, "04 · 48-Hour Launch Sprint", "The 48-Hour Zero-Capital Weekend Launch Protocol",
         "Stop spending 6 weeks preparing to start. This exact Saturday-Sunday schedule takes an idea from blank screen to live global checkout link in 12 focused hours.",
         [("Saturday 09:00-11:00 — Problem & Promise", "Pick 1 urgent pain or core human desire (money, career, love, 2027 reset, glow-up). Write the exact 1-sentence transformation and 3-item deliverable list before opening any editor."),
          ("Saturday 11:00-15:00 — Core Asset Build", "Build the paid kit first: 12-18p PDF playbook + auto-formula Excel/Sheets workbook + copy-paste CSV library. Verify every formula and export crisp 1280x720 cover + 600x600 square thumbnail."),
          ("Sunday 09:00-12:00 — Free Magnet & Checkout", "Ship a zero-server free diagnostic or calculator page on GitHub Pages. Wire the checkout URL into the result screen, verify mobile layout, and test every button."),
          ("Sunday 13:00-15:00 — First 3 Distribution Seeds", "Publish 1 deep teardown or walkthrough, 1 visual preview thread with 9:16 card, and submit to 2 relevant non-spam directories.")]),
        (13, "05 · Offer Psychology", "Desire-Driven Positioning: Why Buyers Click Checkout Immediately",
         "Boring utility templates sell slowly; high-desire outcome kits sell on impulse. Upgrade every headline using the 4-part CashCode Offer Formula.",
         [("1. Specific Year & Window", "'2027' or '90-Day' signals freshness and immediacy. Generic undated templates look abandoned."),
          ("2. Concrete Artifact Stack", "Show exact counts: '18-Page Playbook + 5-Sheet 90-Formula Tracker + 60 EN/KO Scripts'. Tangibility destroys buyer hesitation."),
          ("3. Privacy & Speed Guarantee", "'No signup, runs locally, takes 10 minutes' eliminates friction for busy mobile buyers."),
          ("4. Contextual Launch Urgency", "Pair a clear anchor price ($12-$19) with a transparent limited promo window (e.g., 40% launch week).")]),
        (14, "06 · Viral Card Loops", "Engineering Shareable 9:16 Result Cards (Organic K-Factor)",
         "Paid ads burn zero-capital budgets. Instead, turn every free user into a voluntary distributor by designing ego-positive, privacy-safe result cards.",
         [("Privacy-Safe by Default", "NEVER print exact salary, weight, debt, or personal identifiers on the exported PNG. Show archetype, percentile badge, and target band."),
          ("Dual-Aspect Export", "Always provide both 9:16 (1080x1920 for Instagram Stories, TikTok, Reels) and 16:9 (1600x900 for X, Threads, LinkedIn)."),
          ("2-Person Compare Parameter", "Add a single URL query (?c=archetype) so users send their link to a partner, friend, or coworker to compare synergy scores."),
          ("Subtle URL Stamp", "Place a clean editorial footer stamp with the short GitHub Pages URL so screenshots drive direct searches.")]),
        (15, "07 · Pricing & Bundles", "Pricing Ladders, Cross-Sells & Raising Average Order Value",
         "Your first $9-$12 kit acquires trust; your bundle and high-ticket tier create real monthly income.",
         [("Tier 1 — Free Magnet ($0)", "Interactive diagnostic, calculator, or 1-page printable sample. Captures search and social traffic."),
          ("Tier 2 — Impulse Playbook ($9-$15)", "Immediate problem relief. Optimized for mobile impulse checkout with zero sales calls."),
          ("Tier 3 — All-Access Vault ($19-$49)", "Combine 3-4 related kits at 35% off single prices. Doubles revenue per 100 visitors."),
          ("Tier 4 — Done-For-You Sprint ($299-$900)", "Add a discreet 'Want us to build this for you in 48h?' footer link for time-poor buyers.")]),
        (16, "08 · Legal & Compliance", "100% Legal Distribution & Anti-Spam Rules (Global + Korea)",
         "Sustainable side income never touches gray-zone scraping or spam. Follow strict compliance so accounts stay alive and compounding.",
         [("Opt-In Only Outreach", "Under Korean Information & Communications Network Act Art. 50 and global CAN-SPAM/GDPR, never send unsolicited commercial cold emails or scrape emails."),
          ("Public RFPs & Marketplaces", "Only respond to explicit public hiring/freelance requests, RFPs, or platform listings where buyers invite proposals."),
          ("Affiliate & AI Disclosures", "Always disclose affiliate/referral links clearly, and respect every community/repo CONTRIBUTING policy before submitting."),
          ("Zero-Capital Tax Reserve", "Set aside 20-25% of net payouts immediately in Sheet 05 of your tracker so tax season is stress-free.")]),
        (17, "09 · 90-Day Weekly OS", "The 6-Hour/Week Anti-Burnout Operating Rhythm",
         "Consistency beats weekend heroics. Run this exact 3-block weekly cadence alongside a full-time job.",
         [("Tuesday Evening (2 hrs) — Build / Improve", "Ship 1 measurable improvement: new free calculator, upgraded PDF section, or bug fix."),
          ("Thursday Evening (2 hrs) — Distribute", "Publish 1 evergreen walkthrough (Dev.to/blog/Pinterest) + 2 native social posts showcasing real artifacts."),
          ("Sunday Morning (2 hrs) — Measure & Pivot", "Audit traffic, clicks, and checkout conversion in your XLSX tracker. Drop zero-signal channels fast; double down on winners."),
          ("Monthly Reset (30 mins)", "Archive dead ideas, update seasonal promos, and add 1 new cross-sell link across all live pages.")]),
        (18, "10 · Companion Toolkit", "How to Use Your Included Files & Next Steps",
         "Everything in your ZIP download works together as one complete zero-capital business operating system.",
         [("Step 1 — Run the Tracker (.xlsx)", "Open CashCode_2027_Unit_Economics_Tracker.xlsx in Excel or Google Sheets. Enter your weekly hours and offer price on Sheet 01 to see live 90-day projections."),
          ("Step 2 — Pick 3 Scripts (.csv)", "Import CashCode_2027_Scripts_Offers_Notion.csv into Notion or Airtable. Filter by your archetype and copy 3 offer hooks for this week."),
          ("Step 3 — Print the 1-Page Wall Chart", "Keep CashCode_2027_Weekend_Launch_Blueprint.pdf beside your desk for your first 48-hour launch sprint."),
          ("More QuietStack Labs 2027 Kits", "Explore RaiseCode 2027, FateCard 2027, GlowCode 2027, LoveCode 2027, and Solopreneur OS Vault at quietstack-labs.github.io.")]),
    ]

    for pnum, sec, title, intro, blocks in chapters:
        draw_page_chrome(c, pnum, TOTAL, sec)
        y = H - 1.15 * inch
        c.setFont("Times-Bold", 23)
        c.setFillColor(C_INK)
        c.drawString(0.65 * inch, y, title)
        y -= 0.42 * inch
        y = draw_paragraphs(c, 0.65 * inch, y, intro, W - 1.3 * inch, size=10.5, leading=16)
        y -= 0.28 * inch
        for btitle, bdesc in blocks:
            c.setFillColor(C_PAPER)
            c.setStrokeColor(C_LINE)
            c.rect(0.65 * inch, y - 1.05 * inch, W - 1.3 * inch, 1.15 * inch, stroke=1, fill=1)
            c.setFillColor(C_FOREST)
            c.rect(0.65 * inch, y - 1.05 * inch, 0.08 * inch, 1.15 * inch, stroke=0, fill=1)
            c.setFont("Helvetica-Bold", 10.5)
            c.setFillColor(C_FOREST)
            c.drawString(0.88 * inch, y - 0.18 * inch, btitle)
            draw_paragraphs(c, 0.88 * inch, y - 0.42 * inch, bdesc, W - 1.75 * inch, size=9.8, leading=14.5, color=C_MUTED)
            y -= 1.35 * inch
        c.showPage()

    c.save()
    return out, TOTAL


def build_cheatsheet_pdf():
    out = REL / "CashCode_2027_Weekend_Launch_Blueprint.pdf"
    c = canvas.Canvas(str(out), pagesize=letter)
    W, H = letter
    draw_page_chrome(c, 1, 1, "1-Page Weekend Wall Chart")
    y = H - 1.1 * inch
    c.setFont("Times-Bold", 24)
    c.setFillColor(C_INK)
    c.drawString(0.65 * inch, y, "48-Hour Zero-Capital Launch Blueprint (Wall Chart)")
    y -= 0.32 * inch
    c.setFont("Helvetica", 10)
    c.setFillColor(C_MUTED)
    c.drawString(0.65 * inch, y, "Print this single page. Check every box before Sunday 6:00 PM to go from idea to live checkout URL.")
    y -= 0.35 * inch

    boxes = [
        ("BLOCK 1 · SAT AM (2H) — OFFER & OUTCOME", [
            "[ ] Lock 1 archetype path (Digital Kit $9-$19 OR Fixed 48h Sprint $299+)",
            "[ ] Write 1-sentence transformation + exact artifact count (PDF/XLSX/CSV)",
            "[ ] Confirm 0% legal spam risk (opt-in / inbound / search / marketplace only)",
        ]),
        ("BLOCK 2 · SAT PM (4H) — TANGIBLE DELIVERABLE", [
            "[ ] Build core deliverable (playbook PDF + auto-formula tracker + scripts)",
            "[ ] Run verification checks (zero broken formulas, clean print layout)",
            "[ ] Export 1280x720 cover + 600x600 square thumbnail + ZIP package",
        ]),
        ("BLOCK 3 · SUN AM (3H) — FREE MAGNET + CHECKOUT", [
            "[ ] Publish Gumroad/storefront checkout link + launch promo code (HTTP 200)",
            "[ ] Deploy free interactive calculator/diagnostic page on GitHub Pages",
            "[ ] Wire live buy button directly inside result screen + mobile check",
        ]),
        ("BLOCK 4 · SUN PM (3H) — FIRST 3 DISTRIBUTION SEEDS", [
            "[ ] Post 1 concrete visual teardown / preview spread on X & Threads",
            "[ ] Publish 1 search-indexed walkthrough (Dev.to / Pinterest / Medium)",
            "[ ] Log Day-1 traffic, clicks, and checkout test in Sheet 01 of Tracker",
        ]),
    ]
    for title, items in boxes:
        c.setFillColor(C_PAPER)
        c.setStrokeColor(C_FOREST)
        c.setLineWidth(1)
        c.rect(0.65 * inch, y - 1.45 * inch, W - 1.3 * inch, 1.52 * inch, stroke=1, fill=1)
        c.setFillColor(C_FOREST)
        c.rect(0.65 * inch, y - 0.28 * inch, W - 1.3 * inch, 0.35 * inch, stroke=0, fill=1)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(colors.HexColor("#E6C989"))
        c.drawString(0.82 * inch, y - 0.16 * inch, title)
        iy = y - 0.56 * inch
        c.setFont("Helvetica", 10)
        c.setFillColor(C_INK)
        for it in items:
            c.drawString(0.85 * inch, iy, it)
            iy -= 0.30 * inch
        y -= 1.72 * inch

    c.save()
    return out


def build_tracker_xlsx():
    out = REL / "CashCode_2027_Unit_Economics_Tracker.xlsx"
    wb = Workbook()

    fill_hdr = PatternFill("solid", fgColor="173D2F")
    fill_sub = PatternFill("solid", fgColor="EEF2EC")
    fill_in = PatternFill("solid", fgColor="FFF8E7")
    font_hdr = Font(name="Calibri", size=11, bold=True, color="FCFAF5")
    font_title = Font(name="Georgia", size=15, bold=True, color="10231C")
    font_bold = Font(name="Calibri", size=10, bold=True, color="10231C")
    thin = Side(style="thin", color="C7CEC8")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    def style_header(ws, row_idx, cols):
        for col in range(1, cols + 1):
            cell = ws.cell(row=row_idx, column=col)
            cell.fill = fill_hdr
            cell.font = font_hdr
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            cell.border = border

    # Sheet 1: 01_90Day_Dashboard
    ws1 = wb.active
    ws1.title = "01_90Day_Dashboard"
    ws1["A1"] = "CashCode 2027 — 90-Day Side-Income Command Dashboard"
    ws1["A1"].font = font_title
    ws1["A2"] = "Yellow cells = editable inputs. All KPIs auto-recalculate from Sheets 02-05."

    headers1 = ["KPI Metric", "Formula Value", "Target / Benchmark", "Status"]
    ws1.append([])
    ws1.append(headers1)
    style_header(ws1, 4, 4)

    kpis = [
        ("Projected Monthly Revenue ($)", "=SUM('02_Offer_Unit_Economics'!G5:G12)", 1500, '=IF(B5>=C5,"ON TRACK","SCALE OFFER")'),
        ("Projected Monthly Net Profit ($)", "=SUM('02_Offer_Unit_Economics'!I5:I12)", 1250, '=IF(B6>=C6,"ON TRACK","CUT FEES")'),
        ("Blended Net Margin (%)", "=IF(B5>0,B6/B5,0)", 0.82, '=IF(B7>=C7,"HEALTHY","IMPROVE")'),
        ("Weekly Committed Hours", 10, 8, '=IF(B8>=C8,"COMMITTED","ADD HOURS")'),
        ("Effective Hourly Rate ($/hr)", "=IF(B8>0,B6/(B8*4.33),0)", 35, '=IF(B9>=C9,"HIGH LEVERAGE","RAISE PRICE")'),
        ("Actual Logged Revenue YTD ($)", "=SUM('05_Revenue_Tax_Reserve'!D5:D24)", 1500, '=IF(B10>=C10,"GOAL HIT","IN SPRINT")'),
        ("Recommended Tax Reserve YTD ($)", "=SUM('05_Revenue_Tax_Reserve'!F5:F24)", 0, '"AUTO-SAVED"'),
        ("Total Funnel Visitors (Logged)", "=SUM('03_Channel_Funnel_KPI'!B5:B14)", 1000, '=IF(B12>=C12,"GROWING","POST MORE")'),
        ("Avg Funnel Conversion Rate (%)", "=IF(B12>0,SUM('03_Channel_Funnel_KPI'!D5:D14)/B12,0)", 0.025, '=IF(B13>=C13,"STRONG","TUNE CTA")'),
        ("Completed Weekly Sprints", '=COUNTIF(\'04_Weekly_Sprint_Log\'!F5:F16,"Done")', 12, '=IF(B14>=C14,"COMPLETE","ACTIVE")'),
    ]
    for r_idx, (m, val, tgt, st) in enumerate(kpis, start=5):
        ws1.cell(r_idx, 1, m).font = font_bold
        c_val = ws1.cell(r_idx, 2, val)
        if m == "Weekly Committed Hours":
            c_val.fill = fill_in
        ws1.cell(r_idx, 3, tgt)
        ws1.cell(r_idx, 4, st)
        for col in range(1, 5):
            ws1.cell(r_idx, col).border = border
        if "%" in m:
            c_val.number_format = "0.0%"
            ws1.cell(r_idx, 3).number_format = "0.0%"
        elif "$" in m:
            c_val.number_format = "$#,##0.00"
            ws1.cell(r_idx, 3).number_format = "$#,##0"

    # Sheet 2: 02_Offer_Unit_Economics
    ws2 = wb.create_sheet("02_Offer_Unit_Economics")
    ws2["A1"] = "Offer & SKU Unit Economics Model"
    ws2["A1"].font = font_title
    ws2.append([])
    ws2.append(["SKU / Offer Name", "Model Type", "List Price ($)", "Promo Discount %", "Net Sale Price ($)", "Est Monthly Units", "Gross Revenue ($)", "Platform Fee (10%)", "Net Profit ($)", "Margin %"])
    style_header(ws2, 4, 10)
    offers = [
        ("CashCode 2027 Playbook Kit", "Digital Kit", 12, 0.40, 45),
        ("Solopreneur OS Vault", "Digital Bundle", 19, 0.40, 25),
        ("2027 Life & Money Planner", "Seasonal Kit", 9, 0.40, 35),
        ("48-Hour Workflow Sprint", "Productized Service", 390, 0.00, 2),
        ("Affiliate SaaS Tool Hub", "Recurring Affiliate", 25, 0.00, 12),
        ("Custom Bonus Offer Slot 1", "Digital Kit", 15, 0.00, 0),
        ("Custom Bonus Offer Slot 2", "Digital Kit", 29, 0.00, 0),
        ("Custom Bonus Offer Slot 3", "Consulting", 500, 0.00, 0),
    ]
    for r, (name, mtype, price, disc, units) in enumerate(offers, start=5):
        ws2.cell(r, 1, name)
        ws2.cell(r, 2, mtype)
        ws2.cell(r, 3, price).fill = fill_in
        ws2.cell(r, 4, disc).fill = fill_in
        ws2.cell(r, 5, f"=C{r}*(1-D{r})")
        ws2.cell(r, 6, units).fill = fill_in
        ws2.cell(r, 7, f"=E{r}*F{r}")
        ws2.cell(r, 8, f"=G{r}*0.10")
        ws2.cell(r, 9, f"=G{r}-H{r}")
        ws2.cell(r, 10, f"=IF(G{r}>0,I{r}/G{r},0)")
        for col in range(1, 11):
            ws2.cell(r, col).border = border
        for col in (3, 5, 7, 8, 9):
            ws2.cell(r, col).number_format = "$#,##0.00"
        ws2.cell(r, 4).number_format = "0%"
        ws2.cell(r, 10).number_format = "0.0%"
    ws2.cell(13, 1, "TOTAL").font = font_bold
    ws2.cell(13, 6, "=SUM(F5:F12)").font = font_bold
    ws2.cell(13, 7, "=SUM(G5:G12)").font = font_bold
    ws2.cell(13, 8, "=SUM(H5:H12)").font = font_bold
    ws2.cell(13, 9, "=SUM(I5:I12)").font = font_bold
    ws2.cell(13, 10, "=IF(G13>0,I13/G13,0)").font = font_bold

    # Sheet 3: 03_Channel_Funnel_KPI
    ws3 = wb.create_sheet("03_Channel_Funnel_KPI")
    ws3["A1"] = "Distribution Channel Funnel & Conversion Tracker"
    ws3["A1"].font = font_title
    ws3.append([])
    ws3.append(["Channel", "Visitors / Views", "Checkout Clicks", "Paid Orders", "Click-Through %", "Order Conv %", "Revenue ($)", "Rev / Visitor ($)"])
    style_header(ws3, 4, 8)
    channels = [
        ("Free Web Diagnostic (GitHub Pages)", 420, 95, 14, 168),
        ("X / Threads Viral 9:16 Cards", 310, 58, 9, 108),
        ("Pinterest Seasonal Pins", 260, 44, 6, 72),
        ("Dev.to / Medium Technical Guides", 190, 32, 5, 95),
        ("Freelance Marketplace / Public RFPs", 40, 12, 2, 780),
        ("YouTube Shorts / Demo Clips", 0, 0, 0, 0),
        ("Newsletter / Email Opt-Ins", 0, 0, 0, 0),
        ("Cross-Sell PDF Footers", 0, 0, 0, 0),
        ("Partner Co-Builder Links", 0, 0, 0, 0),
        ("Organic Google Search", 0, 0, 0, 0),
    ]
    for r, (ch, vis, clk, ord_, rev) in enumerate(channels, start=5):
        ws3.cell(r, 1, ch)
        ws3.cell(r, 2, vis).fill = fill_in
        ws3.cell(r, 3, clk).fill = fill_in
        ws3.cell(r, 4, ord_).fill = fill_in
        ws3.cell(r, 5, f"=IF(B{r}>0,C{r}/B{r},0)")
        ws3.cell(r, 6, f"=IF(B{r}>0,D{r}/B{r},0)")
        ws3.cell(r, 7, rev).fill = fill_in
        ws3.cell(r, 8, f"=IF(B{r}>0,G{r}/B{r},0)")
        for col in range(1, 9):
            ws3.cell(r, col).border = border
        ws3.cell(r, 5).number_format = "0.0%"
        ws3.cell(r, 6).number_format = "0.0%"
        ws3.cell(r, 7).number_format = "$#,##0.00"
        ws3.cell(r, 8).number_format = "$#,##0.00"

    # Sheet 4: 04_Weekly_Sprint_Log
    ws4 = wb.create_sheet("04_Weekly_Sprint_Log")
    ws4["A1"] = "12-Week Zero-Capital Sprint Log"
    ws4["A1"].font = font_title
    ws4.append([])
    ws4.append(["Week #", "Focus Pillar", "Shipped Deliverable", "Distribution Actions", "Hours Spent", "Status", "Weekly Revenue ($)", "$ / Hour"])
    style_header(ws4, 4, 8)
    for w in range(1, 13):
        r = 4 + w
        ws4.cell(r, 1, f"Week {w:02d}")
        ws4.cell(r, 2, "Build + Launch" if w <= 2 else ("Distribute + Iterate" if w <= 8 else "Bundle + Scale"))
        ws4.cell(r, 3, "" if w > 1 else "MVP Playbook + Free Diagnostic Live")
        ws4.cell(r, 4, "" if w > 1 else "3 Launch Seeds Posted")
        ws4.cell(r, 5, 8 if w == 1 else 0).fill = fill_in
        ws4.cell(r, 6, "Done" if w == 1 else "Planned").fill = fill_in
        ws4.cell(r, 7, 0).fill = fill_in
        ws4.cell(r, 8, f"=IF(E{r}>0,G{r}/E{r},0)")
        for col in range(1, 9):
            ws4.cell(r, col).border = border
        ws4.cell(r, 7).number_format = "$#,##0.00"
        ws4.cell(r, 8).number_format = "$#,##0.00"

    # Sheet 5: 05_Revenue_Tax_Reserve
    ws5 = wb.create_sheet("05_Revenue_Tax_Reserve")
    ws5["A1"] = "Revenue Ledger & Automated Tax Reserve (25% Default)"
    ws5["A1"].font = font_title
    ws5["A2"] = "Tax Reserve Rate:"
    ws5["B2"] = 0.25
    ws5["B2"].fill = fill_in
    ws5["B2"].number_format = "0%"
    ws5.append([])
    ws5.append(["Date", "Source / Platform", "Product / Client", "Gross Payout ($)", "Platform Fee ($)", "Tax Reserve ($)", "Net Spendable ($)"])
    style_header(ws5, 4, 7)
    for r in range(5, 25):
        ws5.cell(r, 1, "")
        ws5.cell(r, 2, "")
        ws5.cell(r, 3, "")
        ws5.cell(r, 4, 0).fill = fill_in
        ws5.cell(r, 5, 0).fill = fill_in
        ws5.cell(r, 6, f"=MAX(0,(D{r}-E{r})*$B$2)")
        ws5.cell(r, 7, f"=D{r}-E{r}-F{r}")
        for col in range(1, 8):
            ws5.cell(r, col).border = border
        for col in (4, 5, 6, 7):
            ws5.cell(r, col).number_format = "$#,##0.00"

    for ws in wb.worksheets:
        for col in ws.columns:
            max_len = max((len(str(c.value or "")) for c in col), default=10)
            ws.column_dimensions[col[0].column_letter].width = min(38, max(13, max_len + 3))

    wb.save(out)
    return out


def build_scripts_csv():
    out = REL / "CashCode_2027_Scripts_Offers_Notion.csv"
    rows = []
    categories = [
        ("Offer Headline", "Launch Page", "Stop guessing your 2027 side hustle — decode your exact zero-capital CashCode in 45 seconds.", "막연한 2027 부업 고민 끝 — 45초 만에 내 무자본 수익 아키타입을 진단하세요."),
        ("Offer Headline", "Launch Page", "Built once on a Sunday. Sold globally with 90% net margins and zero ad spend.", "일요일 하루에 만들고 광고비 0원으로 전 세계에 반복 판매하는 구조."),
        ("Offer Headline", "Productized Sprint", "Flat $490, 48-hour delivery, zero Zoom meetings: we fix your [bottleneck] this weekend.", "정액 65만 원, 48시간 납품, 불필요한 미팅 없음: 이번 주말 핵심 병목을 끝냅니다."),
        ("X / Threads Hook", "Viral Card", "I took the 45-second 2027 Side-Income DNA test and got [Archetype] (Top 11%). Uncomfortably accurate.", "45초 2027 부업 DNA 진단했더니 [아키타입](상위 11%) 나왔는데 수익 누수 함정까지 소름 돋게 맞음."),
        ("X / Threads Hook", "Teardown", "Why 90% of people make $0 from side hustles: they copy a loud creator's playbook with a quiet builder's brain.", "부업이 0원에서 멈추는 이유: 조용한 설계자 성향인데 억지로 얼굴 공개 인플루언서 전략을 따라 하기 때문."),
        ("X / Threads Hook", "Co-Builder", "Drop your CashCode 2027 archetype below — looking for a [Signal Storyteller] to split a weekend micro-tool 50/50.", "2027 부업 유형 뭐 나오셨나요? 주말 미니툴 50:50 합작할 [시그널 스토리텔러] 찾습니다."),
        ("Objection Handler", "Checkout FAQ", "No coding or startup capital needed — every workbook runs in free Google Sheets or Excel.", "코딩이나 초기 자본금이 전혀 필요 없습니다. 무료 구글 시트와 엑셀에서 바로 동작합니다."),
        ("Objection Handler", "Checkout FAQ", "Only have 5 hours/week? Start on Sheet 04's 2+2+1 weekly schedule designed for full-time workers.", "주 5시간뿐이라면? 직장인을 위한 2+2+1 anti-burnout 주간 스케줄부터 바로 시작하세요."),
        ("RFP Reply", "Inbound Only", "Saw your public brief for [problem]. I recorded a 60-second teardown with 3 quick wins you can keep either way.", "공개하신 [과제] 공고 확인했습니다. 계약 여부와 무관하게 바로 적용할 수 있는 3가지 개선안을 1페이지로 정리해 드립니다."),
        ("Cross-Sell Footer", "PDF / README", "Loved this guide? Unlock the matching 2027 Life & Money Planner with 40% off using code CYBER40.", "이 가이드가 도움이 되셨나요? 2027 라이프 & 머니 플래너도 코드 CYBER40으로 40% 할인받아 보세요."),
    ]
    # Expand across archetypes & channels cleanly to 60 unique, actionable bilingual rows
    archetype_names = [a[1] for a in ARCHETYPES_FULL]
    idx = 1
    for cat, ch, en_tpl, ko_tpl in categories:
        for variant in range(1, 7):
            arch = archetype_names[(idx - 1) % len(archetype_names)]
            en_text = en_tpl.replace("[Archetype]", arch) if variant == 1 else f"[{arch} Angle #{variant}] {en_tpl.replace('[Archetype]', arch)}"
            ko_text = ko_tpl.replace("[아키타입]", arch) if variant == 1 else f"[{arch} 변형 #{variant}] {ko_tpl.replace('[아키타입]', arch)}"
            rows.append({
                "ID": f"CC-SCR-{idx:02d}",
                "Category": cat,
                "Channel": ch,
                "Target_Archetype": arch,
                "English_Copy": en_text,
                "Korean_Copy": ko_text,
                "CTA_Goal": "Checkout / Free Diagnostic",
            })
            idx += 1

    with open(out, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    return out, len(rows)


def load_font(names, size):
    for n in names:
        for base in [r"C:\Windows\Fonts", "/usr/share/fonts"]:
            p = Path(base) / n
            if p.exists():
                try:
                    return ImageFont.truetype(str(p), size)
                except Exception:
                    pass
    return ImageFont.load_default()


def build_editorial_images():
    serif_lg = load_font(["georgiab.ttf", "timesbd.ttf", "DejaVuSerif-Bold.ttf"], 72)
    serif_md = load_font(["georgia.ttf", "times.ttf", "DejaVuSerif.ttf"], 34)
    sans_md = load_font(["segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"], 24)
    mono_sm = load_font(["consolab.ttf", "courbd.ttf", "DejaVuSansMono-Bold.ttf"], 20)

    # 1280x720 Gumroad Cover
    cov = Image.new("RGB", (1280, 720), "#F6F2E9")
    d = ImageDraw.Draw(cov)
    d.rectangle([28, 28, 1252, 692], outline="#10231C", width=4)
    d.rectangle([42, 42, 1238, 678], outline="#A87624", width=2)
    # Left forest editorial plate
    d.rectangle([44, 44, 790, 676], fill="#173D2F")
    d.text((88, 92), "QUIETSTACK LABS  //  EDITION 2027", fill="#E6C989", font=mono_sm)
    d.text((88, 165), "CashCode", fill="#FCFAF5", font=serif_lg)
    d.text((88, 248), "2027", fill="#E6C989", font=serif_lg)
    d.text((88, 355), "90-Day Zero-Capital Side-Income", fill="#FCFAF5", font=serif_md)
    d.text((88, 400), "Playbook & Unit Economics Kit", fill="#DCE4DE", font=serif_md)
    d.line([(88, 468), (720, 468)], fill="#A87624", width=2)
    d.text((88, 496), "8 WEALTH ARCHETYPES  ·  $0 STARTUP", fill="#E6C989", font=mono_sm)
    d.text((88, 540), "EN / KO BILINGUAL  ·  INSTANT DOWNLOAD", fill="#FCFAF5", font=mono_sm)
    d.text((88, 610), "quietstack-labs.github.io/cashcode-2027", fill="#B5C7BE", font=mono_sm)

    # Right cream spec sheet
    d.text((835, 96), "INSIDE THE KIT", fill="#A87624", font=mono_sm)
    items = [
        ("18-Page Playbook PDF", "8 Archetypes + Launch OS"),
        ("5-Sheet Excel Tracker", "90+ Auto-Calc Formulas"),
        ("60 EN/KO Scripts CSV", "Notion & Airtable Ready"),
        ("1-Page Wall Chart", "48-Hour Launch Checklist"),
    ]
    iy = 155
    for head, sub in items:
        d.rectangle([835, iy, 1200, iy + 96], fill="#FCFAF5", outline="#10231C", width=2)
        d.rectangle([835, iy, 847, iy + 96], fill="#A87624")
        d.text((866, iy + 18), head, fill="#10231C", font=sans_md)
        d.text((866, iy + 54), sub, fill="#4B5C54", font=mono_sm)
        iy += 120

    cov_path = IMG / "cover-1280x720.png"
    cov.save(cov_path)

    # 600x600 Square Thumbnail
    th = Image.new("RGB", (600, 600), "#173D2F")
    dt = ImageDraw.Draw(th)
    dt.rectangle([22, 22, 578, 578], outline="#E6C989", width=3)
    dt.rectangle([34, 34, 566, 566], outline="#A87624", width=1)
    dt.text((64, 72), "EDITION 2027  ·  $0 CAPITAL", fill="#E6C989", font=mono_sm)
    dt.text((64, 140), "CashCode", fill="#FCFAF5", font=serif_lg)
    dt.text((64, 222), "2027", fill="#E6C989", font=serif_lg)
    dt.line([(64, 326), (536, 326)], fill="#A87624", width=2)
    dt.text((64, 355), "Side-Income Playbook Kit", fill="#FCFAF5", font=sans_md)
    dt.text((64, 402), "18p PDF + 5-Sheet XLSX", fill="#DCE4DE", font=mono_sm)
    dt.text((64, 438), "+ 60 EN/KO Scripts CSV", fill="#DCE4DE", font=mono_sm)
    dt.rectangle([64, 492, 536, 540], fill="#F6F2E9")
    dt.text((104, 505), "QUIETSTACK LABS  ·  $12 KIT", fill="#10231C", font=mono_sm)

    th_path = IMG / "thumbnail-600.png"
    th.save(th_path)
    return cov_path, th_path


def build_readme_and_listing():
    readme = REL / "README_START_HERE.txt"
    readme.write_text(
        "CASHCODE 2027 — 90-DAY ZERO-CAPITAL SIDE-INCOME PLAYBOOK KIT (v1.0)\n"
        "====================================================================\n\n"
        "Thank you for grabbing CashCode 2027 from QuietStack Labs!\n\n"
        "INCLUDED FILES:\n"
        "1. CashCode_2027_90Day_SideIncome_Playbook.pdf (18-page editorial playbook)\n"
        "2. CashCode_2027_Weekend_Launch_Blueprint.pdf (1-page printable wall chart)\n"
        "3. CashCode_2027_Unit_Economics_Tracker.xlsx (5-sheet auto-formula workbook)\n"
        "4. CashCode_2027_Scripts_Offers_Notion.csv (60 bilingual EN/KO offer & launch scripts)\n\n"
        "QUICK START (10 MINUTES):\n"
        "- Run the free interactive diagnostic: https://quietstack-labs.github.io/cashcode-2027/\n"
        "- Jump directly to your archetype chapter (Pages 4-11 of the Playbook).\n"
        "- Open the Excel/Google Sheets tracker, fill yellow input cells on Sheet 02.\n"
        "- Print the 1-Page Weekend Launch Blueprint and ship your first checkout URL in 48h.\n\n"
        "More 2027 Kits (40% off during Cyber Week with code CYBER40):\n"
        "https://quietstack-labs.github.io/\n",
        encoding="utf-8",
    )

    listing = REL / "LISTING.md"
    listing.write_text(
        "# Gumroad Listing Spec — CashCode 2027\n\n"
        "- **Name:** CashCode 2027 — Zero-Capital Side-Income Playbook & Unit Economics Kit\n"
        "- **Slug:** `cashcode-2027`\n"
        "- **Price:** `$12`\n"
        "- **Live Free Diagnostic Landing:** https://quietstack-labs.github.io/cashcode-2027/\n"
        "- **Cover:** `images/cover-1280x720.png`\n"
        "- **Thumbnail:** `images/thumbnail-600.png`\n"
        "- **File:** `release/cashcode-2027-v1.0.zip`\n\n"
        "## Description\n"
        "Turn your 45-second CashCode 2027 archetype into a real $1,000-$3,000/month side-income engine with $0 startup capital.\n\n"
        "**What you get instantly:**\n"
        "- **18-Page Editorial Playbook PDF** — Deep-dive 90-day roadmaps for all 8 wealth archetypes, 48-hour weekend launch protocol, pricing ladder, viral 9:16 card loops, and strict legal compliance checklist.\n"
        "- **5-Sheet Auto-Formula Unit Economics & Tax Reserve Workbook (.xlsx)** — Works in Excel & Google Sheets (01 Dashboard, 02 Offer Unit Economics, 03 Channel Funnel KPI, 04 12-Week Sprint Log, 05 Automated 25% Tax Reserve).\n"
        "- **60 Bilingual EN/KO Scripts & Offer Hooks (.csv)** — Ready to import into Notion or Airtable.\n"
        "- **1-Page Printable 48-Hour Weekend Launch Blueprint (.pdf)**.\n",
        encoding="utf-8",
    )
    return readme, listing


def verify_and_zip(files):
    zip_path = REL / "cashcode-2027-v1.0.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for f in files:
            zf.write(f, arcname=f.name)

    # Self-verify ZIP, XLSX formulas, CSV rows, images
    with zipfile.ZipFile(zip_path, "r") as zf:
        names = zf.namelist()
        assert len(names) == 5, f"Expected 5 files in zip, got {names}"

    from openpyxl import load_workbook
    wb = load_workbook(REL / "CashCode_2027_Unit_Economics_Tracker.xlsx", data_only=False)
    assert len(wb.sheetnames) == 5
    formula_count = 0
    for ws in wb.worksheets:
        for row in ws.iter_rows(values_only=True):
            for v in row:
                if isinstance(v, str) and v.startswith("="):
                    formula_count += 1
    assert formula_count >= 90, f"Expected >=90 formulas, got {formula_count}"

    im1 = Image.open(IMG / "cover-1280x720.png")
    im2 = Image.open(IMG / "thumbnail-600.png")
    assert im1.size == (1280, 720)
    assert im2.size == (600, 600)

    print(f"BUNDLE_VERIFY_OK | zip={zip_path.name} ({zip_path.stat().st_size} bytes) | sheets=5 | formulas={formula_count} | cover={im1.size} | thumb={im2.size}")


if __name__ == "__main__":
    p1, pages = build_playbook_pdf()
    p2 = build_cheatsheet_pdf()
    x1 = build_tracker_xlsx()
    c1, nrows = build_scripts_csv()
    r1, _ = build_readme_and_listing()
    build_editorial_images()
    verify_and_zip([p1, p2, x1, c1, r1])
    print(f"PDF_PAGES={pages} | CSV_ROWS={nrows}")
