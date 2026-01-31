FROM php:8.2-fpm-alpine

# Set environment variables
ARG SHOPIFY_API_KEY
ENV SHOPIFY_API_KEY=$SHOPIFY_API_KEY

# Validate required build arguments
RUN if [ -z "$SHOPIFY_API_KEY" ]; then \
    echo "Error: SHOPIFY_API_KEY is required but not provided."; \
    exit 1; \
    fi

# Install packages
RUN apk update && apk add --update nodejs npm \
    composer \
    php-pdo_sqlite \
    php-pdo_mysql \
    php-pdo_pgsql \
    postgresql-dev \
    php-simplexml \
    php-fileinfo \
    php-dom \
    php-tokenizer \
    php-xml \
    php-xmlwriter \
    php-session \
    openrc bash nginx \
    supervisor \
    dcron

RUN docker-php-ext-install pdo pdo_pgsql

# Set working directory
WORKDIR /app

# Copy application files
COPY --chown=www-data:www-data web /app

# Install PHP dependencies
RUN composer install

# Build frontend
RUN cd frontend && npm install && npm run build
RUN composer build

# Copy nginx configuration
COPY web/nginx.conf /etc/nginx/nginx.conf

# Copy supervisor configuration
COPY web/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Copy entrypoint script
COPY web/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Use production PHP configuration
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

# Use supervisor as the entrypoint
ENTRYPOINT ["/entrypoint.sh"]
