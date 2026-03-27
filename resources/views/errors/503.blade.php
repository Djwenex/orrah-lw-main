server {
    listen 80;
    server_name orrah.org www.orrah.org;

    root /var/www/orrah-lw-main/public;
    index maintenance.html;

    location / {
        try_files /maintenance.html =503;
    }

    location = /maintenance.html {
        root /var/www/orrah-lw-main/public;
    }

    error_page 503 /maintenance.html;
}