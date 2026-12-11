"""Paste the app's own page capture into its own window capture.

Tern writes two pictures for one --ekran-png run: the WPF window (the WebView2 area stays empty,
airspace cannot be drawn by the window) and <name>-sayfa.png, the page itself. The placeholder is
exactly the page size at (13, 73), so this is a paste, not a guess.
"""
import sys
from PIL import Image

kok, ad = sys.argv[1], sys.argv[2]
pencere = Image.open(f"{kok}\\{ad}.png").convert("RGBA")
try:
    sayfa = Image.open(f"{kok}\\{ad}-sayfa.png").convert("RGBA")
except FileNotFoundError:
    sayfa = None
if sayfa and sayfa.size == (1159, 679):
    pencere.paste(sayfa, (13, 73))
pencere.convert("RGB").save(f"{kok}\\{ad}-kare.png", quality=95)
print(ad, "ok")
