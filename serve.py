#!/usr/bin/env python3
"""ローカル開発サーバー: Cloudflare Pages と同じ .html フォールバック付き"""
import http.server, os, sys
from urllib.parse import urlsplit

class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        # クエリ文字列（?v=goju など）を除いたパスで判定する
        parts = urlsplit(self.path)
        path = self.translate_path(parts.path)
        if not os.path.exists(path) and not parts.path.endswith('/'):
            # 拡張子なし → .html を試す（Cloudflare Pages と同じ挙動）
            if os.path.exists(path + '.html'):
                self.path = parts.path + '.html' + (('?' + parts.query) if parts.query else '')
        return super().send_head()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8799
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public'))
    http.server.ThreadingHTTPServer(('0.0.0.0', port), Handler).serve_forever()
