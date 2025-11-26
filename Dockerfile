FROM nginx:alpine
WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY index.html .
COPY style.css .
COPY script.js .
COPY products.html .
COPY contact.html .
