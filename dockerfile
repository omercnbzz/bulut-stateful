# Temel imaj: Hafif Nginx
FROM nginx:alpine

# Dosyalarımızı Nginx'in sunum klasörüne kopyala
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY main.js /usr/share/nginx/html/

# Portu aç
EXPOSE 80

# (Nginx otomatik başlar, CMD yazmaya gerek yok)