#!/usr/bin/env python3
"""Local test server: python3 serve.py   (then open the address it prints)

Serves this folder with caching turned off, so a plain reload always shows your latest edit.
It listens on your whole Wi-Fi, so a phone on the same network can open the second address too.
"""
import http.server, os, socket, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *a):
        pass


def lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('10.255.255.255', 1))
        return s.getsockname()[0]
    except OSError:
        return None


ip = lan_ip()
print(f'This computer: http://localhost:{PORT}/?esikatselu')
if ip:
    print(f'Phone (same Wi-Fi): http://{ip}:{PORT}/?esikatselu')
print('Stop with Ctrl+C', flush=True)
http.server.ThreadingHTTPServer(('', PORT), NoCache).serve_forever()
