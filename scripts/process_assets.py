"""
Asset processing utility for icy-porto.
Always run inside the project's isolated virtual environment:
  .venv\\Scripts\\python.exe scripts/process_assets.py
"""
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "assets" / "image"
CHAR_DIR = ROOT / "public" / "assets" / "characters"


def remove_white_background(src_path: Path, dst_path: Path, threshold: int = 236) -> None:
    """Flood-fill remove studio white background from edges with soft alpha feathering."""
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    px = img.load()

    visited = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    def is_near_white(r: int, g: int, b: int) -> bool:
        return r >= threshold and g >= threshold and b >= threshold and max(r, g, b) - min(r, g, b) < 22

    # Seed from all 4 borders
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_near_white(r, g, b) and not visited[y][x]:
                visited[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = px[x, y]
            if is_near_white(r, g, b) and not visited[y][x]:
                visited[y][x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        px[cx, cy] = (0, 0, 0, 0)
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_near_white(r, g, b):
                    visited[ny][nx] = True
                    q.append((nx, ny))

    # 1px soft edge feather against remaining near-white halo pixels adjacent to transparency
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if r > 210 and g > 210 and b > 210:
                neighbors_transparent = sum(
                    1
                    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1))
                    if px[nx, ny][3] == 0
                )
                if neighbors_transparent >= 2:
                    px[x, y] = (r, g, b, 90)

    # Trim transparent margins cleanly on top/sides, keeping bottom flush
    bbox = img.getbbox()
    if bbox:
        img = img.crop((bbox[0], bbox[1], bbox[2], h))

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst_path, "WEBP", quality=90, method=6)
    print(f"Saved cutout: {dst_path} ({img.size[0]}x{img.size[1]})")


def optimize_characters() -> None:
    """Convert any PNG/JPG character illustrations in public/assets/characters to compact WebP."""
    if not CHAR_DIR.exists():
        return
    for src in sorted(CHAR_DIR.glob("*.png")) + sorted(CHAR_DIR.glob("*.jpg")):
        img = Image.open(src).convert("RGB")
        img.thumbnail((720, 900), Image.Resampling.LANCZOS)
        dst = src.with_suffix(".webp")
        img.save(dst, "WEBP", quality=88, method=6)
        src.unlink()
        print(f"Optimized character: {dst} ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    profile_src = IMG_DIR / "profile.webp"
    profile_dst = IMG_DIR / "profile-cutout.webp"
    if profile_src.exists():
        remove_white_background(profile_src, profile_dst)
    optimize_characters()
