FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html 8d6f642f1f9784c1cc2c7408d0fe4ee7.jpg /srv/
