"""Read-only internal mockup server; serves prototype only, never repository docs."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import argparse

parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=8765)
parser.add_argument('--bind', default='127.0.0.1',
                    choices=('127.0.0.1', '0.0.0.0'),
                    help='Use 0.0.0.0 only for the approved internal LAN preview')
args = parser.parse_args()
root = (Path(__file__).parent / 'prototype').resolve()
class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        # SimpleHTTPRequestHandler normalizes traversal; also reject symlinks
        # resolving outside the serving root rather than exposing sibling files.
        target = Path(self.translate_path(self.path)).resolve()
        if not target.is_relative_to(root):
            self.send_error(404)
            return None
        return super().send_head()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Robots-Tag', 'noindex, nofollow')
        self.send_header('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'")
        super().end_headers()
    def list_directory(self, path):
        self.send_error(404)
        return None
print(f'INTERNAL MOCKUP: http://{args.bind}:{args.port}/ (root: {root})', flush=True)
ThreadingHTTPServer((args.bind, args.port), partial(Handler, directory=str(root))).serve_forever()
