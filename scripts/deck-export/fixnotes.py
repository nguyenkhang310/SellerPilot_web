"""Split pptxgenjs speaker notes (one run with raw newlines) into real paragraphs."""
import re
import shutil
import sys
import zipfile

src = sys.argv[1]
tmp = src + ".tmp"
pattern = re.compile(
    r'<a:p><a:r><a:rPr lang="en-US" dirty="0"/><a:t>(.*?)</a:t></a:r>'
    r'<a:endParaRPr lang="en-US" dirty="0"/></a:p>',
    re.S,
)


def paragraphs(match):
    lines = [l.strip() for l in re.split(r"\r?\n|&#10;|&#13;", match.group(1)) if l.strip()]
    return "".join(
        f'<a:p><a:r><a:rPr lang="vi-VN" sz="1400"{" b=\"1\"" if i == 0 else ""} dirty="0"/>'
        f"<a:t>{line}</a:t></a:r></a:p>"
        for i, line in enumerate(lines)
    )


with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if re.match(r"ppt/notesSlides/notesSlide\d+\.xml$", item.filename):
            data = pattern.sub(paragraphs, data.decode("utf-8"), count=1).encode("utf-8")
        stored = item.filename.endswith((".mp4", ".jpeg", ".jpg", ".png"))
        zout.writestr(item, data, compress_type=zipfile.ZIP_STORED if stored else zipfile.ZIP_DEFLATED)
shutil.move(tmp, src)
