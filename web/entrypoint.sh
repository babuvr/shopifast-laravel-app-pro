#!/usr/bin/env bash

# Create log directories
mkdir -p /var/log/supervisor
mkdir -p /var/log

# Clean up openrc and nginx configurations
sed -i 's/hostname $opts/# hostname $opts/g' /etc/init.d/hostname
sed -i 's/#rc_sys=""/rc_sys="docker"/g' /etc/rc.conf

cd /app

echo "Running database migrations..."
php artisan migrate --force

echo "Running database seeders..."
php artisan db:seed --force

echo "Clearing and optimizing application..."
php artisan config:clear
php artisan cache:clear
php artisan view:clear
php artisan route:clear
php artisan optimize

# Ensure log directories have correct permissions
chown -R www-data:www-data /var/log

# Start supervisor to manage all processes
exec supervisord -c /etc/supervisor/conf.d/supervisord.conf
