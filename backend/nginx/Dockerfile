FROM nginx:alpine
RUN apk add --no-cache wget
COPY nginx.conf /etc/nginx/nginx.conf
COPY conf.d/default.conf /etc/nginx/conf.d/default.conf
