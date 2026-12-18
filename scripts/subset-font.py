"""Rebuild the small MiSans woff2 subset from every UI string in the game."""
import pathlib
import subprocess
import sys

root = pathlib.Path(__file__).resolve().parent.parent
chars = set(chr(c) for c in range(32, 127))
for rel in ['index.html', 'src/styles.css']:
    chars.update((root / rel).read_text(encoding='utf-8'))
for path in (root / 'src').glob('*.js'):
    chars.update(path.read_text(encoding='utf-8'))
chars = sorted(c for c in chars if ord(c) >= 32)
tmp = root / '.font-chars.txt'
tmp.write_text(''.join(chars), encoding='utf-8')
source = root.parent / 'assets' / 'fonts' / 'MiSans-Regular.otf'
out = root / 'src' / 'assets' / 'fonts' / 'MiSans-Regular.subset.woff2'
cmd = [sys.executable, '-m', 'fontTools.subset', str(source), f'--text-file={tmp}', '--flavor=woff2', f'--output-file={out}', '--layout-features=*', '--no-hinting']
print('chars:', len(chars), '->', out)
subprocess.run(cmd, check=True)
tmp.unlink(missing_ok=True)
