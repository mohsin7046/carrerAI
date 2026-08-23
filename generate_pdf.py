"""
CareerDNA AI - Page Mockup PDF Generator
Generates a professional PDF with screenshots + descriptions for all pages.
"""

from PIL import Image, ImageDraw, ImageFont
import os
import textwrap

# ── Configuration ─────────────────────────────────────────────────────────────
ARTIFACTS_DIR = r"C:\Users\mohsi\.gemini\antigravity\brain\4513d44e-b81a-447a-a176-408b843f9a9a"
OUTPUT_PDF    = r"D:\CarrerDNAAI\CareerDNA_AI_UI_Documentation.pdf"

# A4 landscape at 150 DPI
PAGE_W, PAGE_H = 1684, 1191
BG_COLOR    = (13, 13, 26)       # #0D0D1A – app dark background
CARD_COLOR  = (18, 18, 42)       # #12122A – card background
PURPLE      = (109, 93, 252)     # #6D5DFC – primary
INDIGO      = (79, 70, 229)      # #4F46E5 – secondary
TEXT_WHITE  = (230, 230, 245)
TEXT_GRAY   = (140, 140, 170)
TEXT_PURPLE = (109, 93, 252)
BORDER      = (50, 50, 80)

# ── Page Data ─────────────────────────────────────────────────────────────────
PAGES = [
    {
        "image": "page_login_1786989405716.jpg",
        "title": "Login & Sign Up",
        "subtitle": "Authentication Gateway",
        "number": "01",
        "description": (
            "The Login & Sign Up page serves as the secure entry point to the CareerDNA AI platform. "
            "It features a glassmorphism modal centered over a blurred dark backdrop, maintaining the platform's "
            "premium dark aesthetic. Users can toggle between Login and Sign Up tabs seamlessly. "
            "The login form collects Username and Password with inline icon feedback and validation. "
            "A full-width gradient 'Login' button provides a strong call-to-action, while a 'Continue with Google' "
            "option offers frictionless OAuth access. Security messaging at the bottom reassures users that their "
            "data is protected. Upon successful login, users are redirected to their personalized Dashboard."
        ),
        "features": [
            "Tab switcher: Login / Sign Up with smooth transitions",
            "Username & password fields with icon indicators",
            "Full-width gradient primary CTA button",
            "Google OAuth single-click login option",
            "Secure credential handling via Django REST auth tokens",
            "Responsive modal with glassmorphism dark card styling",
        ],
        "route": "/ (modal overlay)",
        "tech": "React State Modal · Django REST Auth · Token Storage",
    },
    {
        "image": "page_landing_1786989482905.jpg",
        "title": "Landing / Home Page",
        "subtitle": "Public Marketing & Conversion Hub",
        "number": "02",
        "description": (
            "The Landing Page is the public-facing home of CareerDNA AI, designed to convert visitors into users. "
            "A bold hero section with gradient typography immediately communicates the platform's AI-powered value "
            "proposition: 'Find Your Perfect Career Path with AI.' Floating match-score UI on the right side provides "
            "a live preview of results users can expect. Four trust-building stats (10K+ Careers, 95% Accuracy, 50K+ Users, "
            "98% Satisfaction) establish credibility. Six feature cards cover the core pillars: Brain DNA Analysis, "
            "Skills Assessment, Career Matching, Learning Paths, AI Coach, and Future Trends. "
            "The navigation bar links to About, How It Works, Pricing, Success Stories, and Blog pages."
        ),
        "features": [
            "Hero section with gradient headline and animated CTAs",
            "Live career match preview card with percentage rings",
            "4-stat trust row with platform metrics",
            "6-feature card grid with icons and descriptions",
            "Top navigation bar with all public page links",
            "Responsive design adapting to desktop, tablet, mobile",
        ],
        "route": "/  (public)",
        "tech": "React · Lucide Icons · CSS Grid · Glassmorphism",
    },
    {
        "image": "page_dashboard_1786989496044.jpg",
        "title": "User Dashboard",
        "subtitle": "Personalized Career Intelligence Center",
        "number": "03",
        "description": (
            "The Dashboard is the core hub users land on after login. It provides a 360-degree view of their career "
            "journey at a glance. A warm welcome header with the user's name sets a personalized tone. "
            "Four KPI cards display Career Match Score, Assessments Completed, Skills Identified, and Learning Hours — "
            "each backed by live data from the Django backend connected to Supabase PostgreSQL. "
            "The left panel shows Top Career Matches with animated progress bars. The right panel displays Learning "
            "Progress with circular ring charts. An AI Recommendations section at the bottom provides three "
            "intelligent next-action suggestions powered by Gemini AI, helping users stay on track toward their goals."
        ),
        "features": [
            "Personalized welcome with user name from profile API",
            "4 live KPI stat cards (Match Score, Assessments, Skills, Hours)",
            "Top Career Matches with animated horizontal progress bars",
            "Learning Progress rings with course completion data",
            "AI-generated action recommendations via Gemini API",
            "Left sidebar with 12 navigation items covering all features",
        ],
        "route": "/dashboard",
        "tech": "Django REST API · Supabase PostgreSQL · Gemini AI · React",
    },
    {
        "image": "page_assessment_1786989579627.jpg",
        "title": "AI Assessment Quiz",
        "subtitle": "Personality, Skills & Background Profiler",
        "number": "04",
        "description": (
            "The Assessment page guides users through a multi-step profiling process that forms the backbone of their "
            "career DNA analysis. The quiz consists of four stages: Personality Analysis (MBTI-style questions), "
            "Skills & Expertise self-rating, Academic Background submission, and Career Goals definition. "
            "Each stage uses interactive card-based answer selection with clear visual feedback — selected answers "
            "highlight with a purple glow border. A progress bar tracks completion, and a stepper on the left panel "
            "shows which stage is active. The assessment data is submitted to the Django backend, where it is "
            "processed by the AI matching engine to produce personalized career recommendations."
        ),
        "features": [
            "4-stage stepper: Personality, Skills, Academic, Goals",
            "Card-grid answer selection with purple active-state glow",
            "Visual progress bar tracking completion percentage",
            "Back / Next navigation with stage validation",
            "Data submitted to Django AI matching endpoint on completion",
            "Privacy reassurance messaging throughout the flow",
        ],
        "route": "/assessment",
        "tech": "React Multi-Step Form · Django Assessment API · Supabase",
    },
    {
        "image": "page_career_matches_1786989593402.jpg",
        "title": "Career Match Results",
        "subtitle": "AI-Powered Career Compatibility Grid",
        "number": "05",
        "description": (
            "The Career Match Results page presents the output of the AI career-matching engine as a visually rich "
            "grid of career cards. Each card shows the career title, an animated match score ring (e.g. 92%), "
            "expected salary range, a demand badge (High/Medium/Low), key required skill tags, and a 'View Roadmap' "
            "action button. The top-scoring career is highlighted with a glowing purple border and a 'Best Match' badge. "
            "Category filter tabs (All, Tech, Business, Healthcare, Creative) allow users to narrow their results. "
            "Clicking any career card navigates to the Career Detail page for a deep-dive view with full description, "
            "growth trajectory, required qualifications, and day-in-the-life insights."
        ),
        "features": [
            "Animated match score rings (0–100%) per career",
            "'Best Match' badge on highest-scoring career card",
            "Category filter tabs for domain-based browsing",
            "Salary range, demand badges, and skill tag chips",
            "Direct 'View Roadmap' button linking to learning path",
            "Results backed by AI scoring engine in Django backend",
        ],
        "route": "/career-matches",
        "tech": "Django Matching Engine · Supabase · React Card Grid",
    },
    {
        "image": "page_roadmap_1786989628720.jpg",
        "title": "Career Roadmap",
        "subtitle": "Step-by-Step Learning Journey Planner",
        "number": "06",
        "description": (
            "The Career Roadmap page displays a personalized, AI-generated step-by-step plan for achieving the user's "
            "target career. Each milestone is visualized as a node in a vertical timeline with status indicators: "
            "Completed (green), In Progress (purple glow), and Upcoming (gray). Clicking a milestone expands it to "
            "show description, estimated duration, prerequisite skills, and links to recommended courses. "
            "A right-side stats panel shows overall Progress (35%), Completed Milestones (4), Skills Gained (12), "
            "and Estimated Completion date, with a circular progress ring chart. "
            "The roadmap is stored in Supabase and can be updated dynamically as the user completes milestones."
        ),
        "features": [
            "Vertical milestone timeline with status-colored nodes",
            "Status badges: Completed, In Progress, Upcoming",
            "Expandable milestone cards with course links",
            "Right panel stats: Progress %, Milestones, Skills, ETA",
            "Circular progress ring chart for visual completion tracking",
            "'Continue Learning' CTA linking to Learning Recommendations",
        ],
        "route": "/roadmap",
        "tech": "Django Roadmap API · Supabase · React Timeline Component",
    },
]

# ── Font helpers ───────────────────────────────────────────────────────────────
def try_font(size, bold=False):
    candidates = []
    if bold:
        candidates = [
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/calibrib.ttf",
            "C:/Windows/Fonts/segoeuib.ttf",
        ]
    else:
        candidates = [
            "C:/Windows/Fonts/arial.ttf",
            "C:/Windows/Fonts/calibri.ttf",
            "C:/Windows/Fonts/segoeui.ttf",
        ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

# ── Drawing helpers ────────────────────────────────────────────────────────────
def rounded_rect(draw, xy, radius, fill, outline=None, width=1):
    x1, y1, x2, y2 = xy
    draw.rounded_rectangle([x1, y1, x2, y2], radius=radius, fill=fill,
                            outline=outline, width=width)

def draw_gradient_bar(img, x, y, w, h):
    """Draw a horizontal gradient bar from PURPLE to INDIGO."""
    for i in range(w):
        t = i / w
        r = int(PURPLE[0] * (1-t) + INDIGO[0] * t)
        g = int(PURPLE[1] * (1-t) + INDIGO[1] * t)
        b = int(PURPLE[2] * (1-t) + INDIGO[2] * t)
        img.paste((r, g, b), [x+i, y, x+i+1, y+h])

def draw_multiline(draw, text, x, y, font, fill, max_width, line_height=28):
    """Wrap and draw text within max_width, return final y."""
    words = text.split()
    lines = []
    current = ""
    for word in words:
        test = (current + " " + word).strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    cy = y
    for line in lines:
        draw.text((x, cy), line, font=font, fill=fill)
        cy += line_height
    return cy

# ── Cover Page ─────────────────────────────────────────────────────────────────
def make_cover():
    img = Image.new("RGB", (PAGE_W, PAGE_H), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Decorative gradient header strip
    draw_gradient_bar(img, 0, 0, PAGE_W, 8)

    # Purple glow circle (decorative)
    for r in range(320, 0, -20):
        alpha = int(40 * (1 - r/320))
        glow_color = (PURPLE[0], PURPLE[1], PURPLE[2])
        draw.ellipse([PAGE_W//2 - r + 300, PAGE_H//2 - r - 80,
                      PAGE_W//2 + r + 300, PAGE_H//2 + r - 80],
                     fill=(*glow_color, alpha) if False else BG_COLOR,
                     outline=None)

    # Big logo text
    f_logo   = try_font(80, bold=True)
    f_sub    = try_font(28, bold=False)
    f_tag    = try_font(20)
    f_small  = try_font(17)

    # Central card
    cx, cy_card = PAGE_W//2, PAGE_H//2 - 60
    card_w, card_h = 900, 400
    rounded_rect(draw,
                 [cx - card_w//2, cy_card - card_h//2,
                  cx + card_w//2, cy_card + card_h//2],
                 radius=24, fill=CARD_COLOR, outline=BORDER, width=1)

    # Gradient top accent on card
    draw_gradient_bar(img, cx - card_w//2, cy_card - card_h//2, card_w, 4)

    # Title
    title = "CareerDNA AI"
    bbox = draw.textbbox((0,0), title, font=f_logo)
    tw = bbox[2] - bbox[0]
    draw.text((cx - tw//2, cy_card - 155), title, font=f_logo, fill=TEXT_WHITE)

    # Tagline
    tag = "UI / UX Design Documentation"
    bbox2 = draw.textbbox((0,0), tag, font=f_sub)
    draw.text((cx - (bbox2[2]-bbox2[0])//2, cy_card - 55), tag, font=f_sub, fill=TEXT_PURPLE)

    # Divider
    draw.line([cx - 280, cy_card - 10, cx + 280, cy_card - 10], fill=BORDER, width=1)

    # Description
    desc = "A complete visual walkthrough of all screens, pages, and components\nbuilt for the CareerDNA AI career guidance platform."
    for i, line in enumerate(desc.split("\n")):
        bbox3 = draw.textbbox((0,0), line, font=f_tag)
        draw.text((cx - (bbox3[2]-bbox3[0])//2, cy_card + 10 + i*34), line, font=f_tag, fill=TEXT_GRAY)

    # Stats row
    stats = [("6", "Pages Covered"), ("19", "Components"), ("Full Stack", "Django + React"), ("Supabase", "PostgreSQL")]
    stat_y = cy_card + 120
    sw = card_w // len(stats)
    for i, (val, lbl) in enumerate(stats):
        sx = cx - card_w//2 + sw*i + sw//2
        vbbox = draw.textbbox((0,0), val, font=try_font(30, bold=True))
        draw.text((sx - (vbbox[2]-vbbox[0])//2, stat_y), val, font=try_font(30, bold=True), fill=TEXT_WHITE)
        lbbox = draw.textbbox((0,0), lbl, font=f_small)
        draw.text((sx - (lbbox[2]-lbbox[0])//2, stat_y + 40), lbl, font=f_small, fill=TEXT_GRAY)
        if i < len(stats)-1:
            draw.line([cx - card_w//2 + sw*(i+1), stat_y, cx - card_w//2 + sw*(i+1), stat_y+70], fill=BORDER, width=1)

    # Footer
    footer = "Generated by CareerDNA AI Documentation Generator  •  2026"
    fbbox = draw.textbbox((0,0), footer, font=f_small)
    draw.text((cx - (fbbox[2]-fbbox[0])//2, PAGE_H - 60), footer, font=f_small, fill=TEXT_GRAY)

    # Bottom gradient strip
    draw_gradient_bar(img, 0, PAGE_H - 6, PAGE_W, 6)

    return img

# ── Content Page ───────────────────────────────────────────────────────────────
def make_page(data):
    img = Image.new("RGB", (PAGE_W, PAGE_H), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Gradient top and bottom strips
    draw_gradient_bar(img, 0, 0, PAGE_W, 6)
    draw_gradient_bar(img, 0, PAGE_H - 6, PAGE_W, 6)

    # ── LEFT COLUMN: Screenshot ───────────────────────────────────────────
    left_x, left_w = 40, 900
    img_path = os.path.join(ARTIFACTS_DIR, data["image"])

    if os.path.exists(img_path):
        sc = Image.open(img_path).convert("RGB")
        target_w = left_w - 20
        aspect = sc.height / sc.width
        target_h = int(target_w * aspect)
        max_h = PAGE_H - 180
        if target_h > max_h:
            target_h = max_h
            target_w = int(max_h / aspect)
        sc = sc.resize((target_w, target_h), Image.LANCZOS)

        # Screenshot frame card
        sc_y = 90
        pad = 12
        rounded_rect(draw,
                     [left_x, sc_y - pad, left_x + target_w + pad*2, sc_y + target_h + pad*2],
                     radius=16, fill=CARD_COLOR, outline=BORDER, width=1)
        img.paste(sc, (left_x + pad, sc_y))
    else:
        # Placeholder if image missing
        rounded_rect(draw, [left_x, 90, left_x + left_w, 90 + 500],
                     radius=16, fill=CARD_COLOR, outline=BORDER, width=1)
        f_ph = try_font(24)
        draw.text((left_x + 30, 300), "[ Screenshot not available ]", font=f_ph, fill=TEXT_GRAY)

    # ── RIGHT COLUMN: Description ─────────────────────────────────────────
    right_x = 980
    right_w  = PAGE_W - right_x - 40
    cur_y    = 50

    # Page number badge
    f_num = try_font(13, bold=True)
    badge_txt = f"PAGE  {data['number']}"
    btw = draw.textbbox((0,0), badge_txt, font=f_num)[2]
    rounded_rect(draw, [right_x, cur_y, right_x + btw + 24, cur_y + 28],
                 radius=6, fill=(30, 24, 80), outline=PURPLE, width=1)
    draw.text((right_x + 12, cur_y + 6), badge_txt, font=f_num, fill=TEXT_PURPLE)
    cur_y += 44

    # Title
    f_title = try_font(36, bold=True)
    cur_y = draw_multiline(draw, data["title"], right_x, cur_y, f_title, TEXT_WHITE, right_w, line_height=44)
    cur_y += 6

    # Subtitle
    f_sub2 = try_font(16)
    draw.text((right_x, cur_y), data["subtitle"], font=f_sub2, fill=TEXT_PURPLE)
    cur_y += 30

    # Divider
    draw_gradient_bar(img, right_x, cur_y, right_w, 2)
    cur_y += 14

    # Description
    f_desc = try_font(15)
    cur_y = draw_multiline(draw, data["description"], right_x, cur_y, f_desc, TEXT_GRAY, right_w, line_height=26)
    cur_y += 20

    # Features section
    f_feat_head = try_font(14, bold=True)
    draw.text((right_x, cur_y), "KEY FEATURES", font=f_feat_head, fill=TEXT_WHITE)
    cur_y += 26

    f_feat = try_font(14)
    for feat in data["features"]:
        # Bullet dot
        draw.ellipse([right_x, cur_y + 7, right_x + 7, cur_y + 14], fill=PURPLE)
        cur_y = draw_multiline(draw, feat, right_x + 16, cur_y, f_feat, TEXT_GRAY, right_w - 16, line_height=22)
        cur_y += 4

    cur_y += 10

    # Tech stack
    draw_gradient_bar(img, right_x, cur_y, right_w, 1)
    cur_y += 12

    f_tech_head = try_font(12, bold=True)
    draw.text((right_x, cur_y), "TECH STACK", font=f_tech_head, fill=TEXT_WHITE)
    cur_y += 22
    f_tech = try_font(13)
    cur_y = draw_multiline(draw, data["tech"], right_x, cur_y, f_tech, TEXT_GRAY, right_w, line_height=22)
    cur_y += 8

    # Route
    draw.text((right_x, cur_y), "ROUTE", font=f_tech_head, fill=TEXT_WHITE)
    cur_y += 22
    draw.text((right_x, cur_y), data["route"], font=f_tech, fill=TEXT_PURPLE)

    # Left column header (page title label)
    f_lh = try_font(14, bold=True)
    label = f"  {data['number']} · {data['title']}"
    draw.text((left_x, 50), label, font=f_lh, fill=TEXT_WHITE)

    return img

# ── Table of Contents ──────────────────────────────────────────────────────────
def make_toc():
    img = Image.new("RGB", (PAGE_W, PAGE_H), BG_COLOR)
    draw = ImageDraw.Draw(img)

    draw_gradient_bar(img, 0, 0, PAGE_W, 6)
    draw_gradient_bar(img, 0, PAGE_H - 6, PAGE_W, 6)

    f_head = try_font(48, bold=True)
    f_sub  = try_font(18)
    f_item = try_font(20, bold=True)
    f_desc = try_font(15)

    # Header
    draw.text((80, 60), "Table of Contents", font=f_head, fill=TEXT_WHITE)
    draw.text((80, 126), "All pages & features documented in this report", font=f_sub, fill=TEXT_GRAY)
    draw_gradient_bar(img, 80, 168, PAGE_W - 160, 2)

    cols = 2
    col_w = (PAGE_W - 160) // cols
    start_y = 200

    for i, page in enumerate(PAGES):
        col = i % cols
        row = i // cols
        cx = 80 + col * col_w
        cy = start_y + row * 160

        # Card background
        rounded_rect(draw, [cx, cy, cx + col_w - 30, cy + 140],
                     radius=12, fill=CARD_COLOR, outline=BORDER, width=1)
        draw_gradient_bar(img, cx, cy, col_w - 30, 3)

        # Number
        num_f = try_font(36, bold=True)
        draw.text((cx + 20, cy + 15), page["number"], font=num_f, fill=PURPLE)

        # Title & sub
        draw.text((cx + 80, cy + 20), page["title"], font=f_item, fill=TEXT_WHITE)
        draw.text((cx + 80, cy + 52), page["subtitle"], font=f_desc, fill=TEXT_GRAY)

        # Route chip
        r_f = try_font(12)
        route_txt = page["route"]
        rounded_rect(draw, [cx + 80, cy + 82, cx + 80 + len(route_txt)*7 + 16, cy + 104],
                     radius=5, fill=(30, 24, 80), outline=PURPLE, width=1)
        draw.text((cx + 88, cy + 87), route_txt, font=r_f, fill=TEXT_PURPLE)

    # Footer
    f_foot = try_font(14)
    foot_txt = "CareerDNA AI  ·  Complete UI Documentation  ·  2026"
    fbbox = draw.textbbox((0,0), foot_txt, font=f_foot)
    draw.text((PAGE_W//2 - (fbbox[2]-fbbox[0])//2, PAGE_H - 50), foot_txt, font=f_foot, fill=TEXT_GRAY)

    return img

# ── Main ───────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("CareerDNA AI – PDF Generator")
    print(f"Output: {OUTPUT_PDF}\n")

    pdf_pages = []

    print("Generating cover page...")
    pdf_pages.append(make_cover())

    print("Generating table of contents...")
    pdf_pages.append(make_toc())

    for i, page_data in enumerate(PAGES):
        print(f"Generating page {page_data['number']}: {page_data['title']}...")
        pdf_pages.append(make_page(page_data))

    # Save PDF
    print(f"\nSaving PDF with {len(pdf_pages)} pages to:\n  {OUTPUT_PDF}")
    first = pdf_pages[0].convert("RGB")
    rest  = [p.convert("RGB") for p in pdf_pages[1:]]
    first.save(
        OUTPUT_PDF,
        save_all=True,
        append_images=rest,
        resolution=150,
    )
    print(f"\n✅  Done! PDF saved at: {OUTPUT_PDF}")
