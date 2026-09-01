Context: I have an existing portfolio website project in my current folder. 
I want you to first scan the project (check my CSS/Tailwind config, theme 
files, or existing color variables) to understand my current color palette, 
typography, and overall design language before writing any new code. Use 
available MCP tools/servers to check the latest GSAP documentation and 
best practices before implementing.

Task: Build a "Services" section with a hover-fill animation using GSAP, 
matching my site's existing color theme.

Structure:
- Section heading: "Services"
- 4 stacked rows, each separated by a thin divider line:
  1. Full-Stack Development
  2. Agentic AI & Generative AI
  3. Machine Learning & Data Science
  4. Statistics

Animation behavior (on hover, per row):
1. A solid color fill (use my site's accent/primary color, or a fitting 
   dark contrast color from my existing palette) animates from the bottom 
   edge of the row upward to fill 100% of the row height. Use GSAP with 
   clip-path or a scaleY/height approach, duration ~0.5s, ease "power3.out".
2. The row's text color transitions simultaneously (in the same timeline, 
   not sequential) to a color that stays readable against the new fill 
   background — pick the correct contrast color from my palette 
   automatically.
3. On the left side and right side of the row, tech-stack logo icons 
   (I'll provide/replace image assets later — use placeholder icon boxes 
   for now) fade in and slide in slightly (from ~20px offset to 0), 
   staggered a touch after the fill starts.
4. On mouseleave, everything reverses smoothly back to the default state 
   (fill retracts down, text reverts, logos fade out).
5. Each row's animation must be fully independent — hovering one row 
   should not affect the others.

Technical requirements:
- Use GSAP (gsap.timeline()) for all animations, no CSS-only transitions 
  for the fill.
- Make it responsive (mobile: consider disabling side logos or stacking 
  them, since hover doesn't apply on touch devices — handle tap or just 
  keep it simple/static on mobile).
- Keep the code modular so I can easily swap in real logo images later 
  for each of the 4 rows.
- Match spacing, font, and border-radius conventions already used 
  elsewhere in my project — don't introduce a new design style.
- Add smooth performance (avoid layout thrashing — use transform/opacity 
  where possible, clip-path for the fill).

Please implement this directly into my project's existing component 
structure/file conventions (check how other sections are built and 
follow the same pattern).