"""Server kecil untuk mencoba undangan di HP asli lewat Wi-Fi yang sama.
  npm run hp            -> bisa dibuka dari HP di jaringan yang sama
  python3 alat/server-hp.py --lokal  -> hanya dari Mac ini
Bedanya dari http.server biasa: file teks & model dikompres (gzip), musik bisa diputar di iPhone (Range),
dan laporan performa dari halaman ?cek=1 dicatat ke laporan-hp.jsonl."""
import gzip, json, os, re, socket, sys, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZIP = ('.html', '.js', '.mjs', '.css', '.json', '.gltf', '.bin', '.svg', '.hdr'); CACHE = {}
class H(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def reply(s, code, body=b'', **h):
        s.send_response(code)
        for k, v in h.items(): s.send_header(k.replace('_', '-'), v)
        s.send_header('Content-Length', str(len(body))); s.end_headers()
        if s.command != 'HEAD': s.wfile.write(body)
    def do_POST(s):
        n = int(s.headers.get('Content-Length') or 0)
        if s.path != '/__lapor' or n > 20000: return s.reply(404)
        try: d = json.loads(s.rfile.read(n))
        except ValueError: return s.reply(400)
        d['waktu'] = time.strftime('%H:%M:%S'); open(os.path.join(ROOT, 'laporan-hp.jsonl'), 'a').write(json.dumps(d) + '\n'); s.reply(204)
    def do_HEAD(s): s.do_GET()
    def do_GET(s):
        p = os.path.realpath(s.translate_path(s.path))
        if os.path.isdir(p): p = os.path.join(p, 'index.html')
        rel = os.path.relpath(p, ROOT)
        if rel.startswith('..') or any(x.startswith('.') for x in rel.split(os.sep)) or rel == 'laporan-hp.jsonl' or not os.path.isfile(p): return s.reply(404)
        h = {'Content_Type': s.guess_type(p), 'Cache_Control': 'no-cache', 'Accept_Ranges': 'bytes'}
        data = open(p, 'rb').read(); r = re.match(r'bytes=(\d+)-(\d*)$', s.headers.get('Range', ''))
        if r:
            a = int(r[1]); b = min(int(r[2] or len(data) - 1), len(data) - 1)
            if a >= len(data): return s.reply(416)
            return s.reply(206, data[a:b + 1], Content_Range=f'bytes {a}-{b}/{len(data)}', **h)
        if p.endswith(ZIP) and 'gzip' in s.headers.get('Accept-Encoding', ''):
            k = (p, os.path.getmtime(p)); data = CACHE.setdefault(k, gzip.compress(data, 6)); h['Content_Encoding'] = 'gzip'
        s.reply(200, data, **h)
if __name__ == '__main__':
    lokal = '--lokal' in sys.argv; port = int(os.environ.get('PORT', 4325))
    srv = ThreadingHTTPServer(('127.0.0.1' if lokal else '0.0.0.0', port), H)
    ip = '127.0.0.1'
    if not lokal:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as k:
            try: k.connect(('10.255.255.255', 1)); ip = k.getsockname()[0]
            except OSError: pass
    print(f'Buka di HP: http://{ip}:{port}/?to=Bapak%20Budi   (tambah &cek=1 untuk lihat FPS)', flush=True)
    try: srv.serve_forever()
    except KeyboardInterrupt: pass
