#!/usr/bin/env python3
"""Sets assets/latest-job.jpg to a different job photo each day (used by the day-2 lead text)."""
import os, datetime
from zoneinfo import ZoneInfo
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
names = [l.strip() for l in open(os.path.join(ROOT, "_blog", "job_photos.txt")) if l.strip() and not l.startswith("#")]
day = datetime.datetime.now(ZoneInfo("America/Chicago")).date()
pick = names[day.toordinal() % len(names)]
im = Image.open(os.path.join(ROOT, "assets", "work", pick)).convert("RGB")
im.thumbnail((1200, 1200))
im.save(os.path.join(ROOT, "assets", "latest-job.jpg"), quality=82, optimize=True)
print("latest-job.jpg ->", pick)
