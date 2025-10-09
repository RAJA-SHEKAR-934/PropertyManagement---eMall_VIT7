# eMall Property Management - Deployment Guide

## Overview

This guide provides comprehensive instructions for deploying the eMall Property Management system to production environments. The system consists of an Angular 17 frontend with Spring Boot 3.5.5 backend.

---

## System Architecture

### Frontend (Angular 17)
- **Framework**: Angular 17 with standalone components
- **UI Libraries**: Angular Material, Bootstrap, Tailwind CSS
- **Charts**: Chart.js with ng2-charts
- **Calendar**: FullCalendar integration
- **Build Output**: Static files in `dist/frontend/`

### Backend (Spring Boot 3.5.5)
- **Framework**: Spring Boot with Spring Security
- **Database**: SQLite (development) / MySQL (production)
- **Authentication**: JWT-based with role-based access control
- **Migrations**: Flyway for database versioning
- **Build Output**: JAR file with embedded Tomcat

---

## Pre-Deployment Checklist

### Environment Requirements
- [ ] **Java 17+** installed on target server
- [ ] **Node.js 18+** and npm (for build process)
- [ ] **MySQL 8.0+** (for production database)
- [ ] **Nginx/Apache** (optional, for reverse proxy)
- [ ] **SSL Certificate** (for HTTPS)

### Security Requirements
- [ ] **Firewall Configuration**: Only necessary ports open
- [ ] **Database Security**: Secure credentials and network access
- [ ] **JWT Secret**: Strong, environment-specific secret key
- [ ] **HTTPS**: SSL/TLS certificate configured
- [ ] **CORS**: Proper cross-origin configuration

---

## Environment Configuration

### Production Environment Variables

#### Backend Configuration (`application-prod.properties`)
```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/emall_prod
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Flyway Configuration
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.baseline-on-migrate=true

# JWT Configuration
jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

# Logging Configuration
logging.level.com.emall=INFO
logging.level.org.springframework.security=WARN
logging.file.name=/var/log/emall/application.log

# CORS Configuration
cors.allowed-origins=${CORS_ORIGINS:http://localhost:4200}
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
cors.allow-credentials=true
```

#### Frontend Configuration (`environment.prod.ts`)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-domain.com/api',
  appName: 'eMall Property Management',
  version: '1.0.0',
  features: {
    calendar: true,
    reports: true,
    analytics: true
  }
};
```

### Required Environment Variables
```bash
# Database Configuration
export DB_USERNAME="emall_user"
export DB_PASSWORD="secure_password_here"

# JWT Configuration
export JWT_SECRET="your-256-bit-secret-key-here"

# CORS Configuration
export CORS_ORIGINS="https://your-domain.com,https://www.your-domain.com"

# Application Configuration
export SPRING_PROFILES_ACTIVE="prod"
export JAVA_OPTS="-Xmx1024m -Xms512m"
```

---

## Database Setup

### MySQL Production Database

#### 1. Create Database and User
```sql
-- Create database
CREATE DATABASE emall_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'emall_user'@'localhost' IDENTIFIED BY 'secure_password_here';

-- Grant permissions
GRANT ALL PRIVILEGES ON emall_prod.* TO 'emall_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 2. Database Migration
```bash
# Flyway will automatically run migrations on application startup
# Migrations are located in src/main/resources/db/migration/

# Manual migration (if needed)
mvn flyway:migrate -Dflyway.url=jdbc:mysql://localhost:3306/emall_prod \
                   -Dflyway.user=emall_user \
                   -Dflyway.password=secure_password_here
```

#### 3. Initial Data Setup
```sql
-- Insert default admin user (run after first migration)
INSERT INTO users (id, email, password, first_name, last_name, created_at, updated_at) 
VALUES (1, 'admin@emall.com', '$2a$10$encrypted_password_hash', 'System', 'Administrator', NOW(), NOW());

INSERT INTO user_roles (user_id, role) VALUES (1, 'ADMIN');
```

---

## Build Process

### Frontend Build

#### 1. Install Dependencies
```bash
cd emall/frontend
npm ci --production
```

#### 2. Production Build
```bash
# Build for production
npm run build:prod

# Or using Angular CLI directly
npx ng build --configuration production

# Verify build output
ls -la dist/frontend/
```

#### 3. Build Verification
```bash
# Check bundle sizes
du -sh dist/frontend/*

# Verify all assets are present
find dist/frontend -name "*.js" -o -name "*.css" -o -name "*.html"
```

### Backend Build

#### 1. Maven Production Build
```bash
cd emall/backend
mvn clean package -Pprod -DskipTests

# Or with tests
mvn clean package -Pprod
```

#### 2. JAR File Verification
```bash
# Check JAR file
ls -la target/emall-backend-*.jar

# Verify JAR contents
jar tf target/emall-backend-*.jar | grep -E "(application|static)"
```

---

## Deployment Strategies

### Strategy 1: Spring Boot with Static Files (Recommended)

#### Configuration
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/**")
                .addResourceLocations("classpath:/static/")
                .setCachePeriod(31536000); // 1 year cache
    }
    
    @Controller
    public class FrontendController {
        @RequestMapping(value = "/{path:[^\\.]*}")
        public String redirect() {
            return "forward:/index.html";
        }
    }
}
```

#### Deployment Steps
```bash
# 1. Copy frontend build to backend static resources
cp -r emall/frontend/dist/frontend/* emall/backend/src/main/resources/static/

# 2. Rebuild backend with frontend assets
cd emall/backend
mvn clean package -Pprod

# 3. Deploy single JAR file
java -jar target/emall-backend-*.jar
```

### Strategy 2: Separate Frontend/Backend with Nginx

#### Nginx Configuration (`/etc/nginx/sites-available/emall`)
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;

    # Frontend static files
    location / {
        root /var/www/emall/frontend;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

#### Deployment Steps
```bash
# 1. Deploy frontend
sudo cp -r emall/frontend/dist/frontend/* /var/www/emall/frontend/
sudo chown -R www-data:www-data /var/www/emall/frontend/

# 2. Deploy backend
sudo cp emall/backend/target/emall-backend-*.jar /opt/emall/
sudo systemctl restart emall-backend

# 3. Reload Nginx
sudo nginx -t
sudo systemctl reload nginx
```

---

## Service Configuration

### Systemd Service (`/etc/systemd/system/emall-backend.service`)
```ini
[Unit]
Description=eMall Property Management Backend
After=network.target mysql.service

[Service]
Type=simple
User=emall
Group=emall
WorkingDirectory=/opt/emall
ExecStart=/usr/bin/java -jar /opt/emall/emall-backend.jar
Restart=always
RestartSec=10

# Environment variables
Environment=SPRING_PROFILES_ACTIVE=prod
Environment=DB_USERNAME=emall_user
Environment=DB_PASSWORD=secure_password_here
Environment=JWT_SECRET=your-256-bit-secret-key-here

# Logging
StandardOutput=journal
StandardError=journal
SyslogIdentifier=emall-backend

# Security
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=strict
ReadWritePaths=/var/log/emall

[Install]
WantedBy=multi-user.target
```

### Service Management
```bash
# Enable and start service
sudo systemctl enable emall-backend
sudo systemctl start emall-backend

# Check status
sudo systemctl status emall-backend

# View logs
sudo journalctl -u emall-backend -f
```

---

## SSL/TLS Configuration

### Let's Encrypt with Certbot
```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Manual SSL Certificate
```bash
# Generate CSR (if needed)
openssl req -new -newkey rsa:2048 -nodes -keyout private.key -out certificate.csr

# Install certificate files
sudo cp certificate.crt /etc/ssl/certs/emall.crt
sudo cp private.key /etc/ssl/private/emall.key
sudo chmod 600 /etc/ssl/private/emall.key
```

---

## Monitoring and Logging

### Application Monitoring

#### Health Check Endpoint
```bash
# Backend health check
curl https://your-domain.com/api/actuator/health

# Expected response
{
  "status": "UP",
  "components": {
    "db": {"status": "UP"},
    "diskSpace": {"status": "UP"}
  }
}
```

#### Log Configuration
```bash
# Create log directory
sudo mkdir -p /var/log/emall
sudo chown emall:emall /var/log/emall

# Log rotation
sudo tee /etc/logrotate.d/emall << EOF
/var/log/emall/*.log {
    daily
    rotate 30
    compress
    delaycompress
    missingok
    notifempty
    create 644 emall emall
}
EOF
```

### System Monitoring
```bash
# Monitor system resources
htop
df -h
free -h

# Monitor application
sudo systemctl status emall-backend
sudo journalctl -u emall-backend --since "1 hour ago"

# Monitor database
mysql -u emall_user -p -e "SHOW PROCESSLIST;"
```

---

## Backup and Recovery

### Database Backup
```bash
#!/bin/bash
# backup-database.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups/emall"
DB_NAME="emall_prod"

mkdir -p $BACKUP_DIR

# Create backup
mysqldump -u emall_user -p$DB_PASSWORD $DB_NAME > $BACKUP_DIR/emall_backup_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/emall_backup_$DATE.sql

# Remove backups older than 30 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete

echo "Backup completed: emall_backup_$DATE.sql.gz"
```

### Application Backup
```bash
#!/bin/bash
# backup-application.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups/emall"

# Backup application files
tar -czf $BACKUP_DIR/emall_app_$DATE.tar.gz \
    /opt/emall/emall-backend.jar \
    /var/www/emall/frontend \
    /etc/nginx/sites-available/emall \
    /etc/systemd/system/emall-backend.service

echo "Application backup completed: emall_app_$DATE.tar.gz"
```

### Automated Backup Schedule
```bash
# Add to crontab
sudo crontab -e

# Daily database backup at 2 AM
0 2 * * * /opt/scripts/backup-database.sh

# Weekly application backup on Sunday at 3 AM
0 3 * * 0 /opt/scripts/backup-application.sh
```

---

## Performance Optimization

### Frontend Optimization
```bash
# Enable Gzip compression in Nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

# Enable browser caching
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### Backend Optimization
```properties
# JVM tuning
JAVA_OPTS="-Xmx2048m -Xms1024m -XX:+UseG1GC -XX:MaxGCPauseMillis=200"

# Database connection pooling
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.idle-timeout=600000
spring.datasource.hikari.max-lifetime=1800000
```

---

## Security Hardening

### Server Security
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Configure firewall
sudo ufw enable
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS

# Disable unnecessary services
sudo systemctl disable apache2 # if not using
sudo systemctl disable sendmail # if not using
```

### Application Security
```properties
# Security headers
security.headers.frame-options=DENY
security.headers.content-type-options=nosniff
security.headers.xss-protection=1; mode=block

# Session security
server.servlet.session.cookie.secure=true
server.servlet.session.cookie.http-only=true
server.servlet.session.cookie.same-site=strict
```

---

## Troubleshooting Guide

### Common Issues

#### 1. Application Won't Start
```bash
# Check Java version
java -version

# Check port availability
sudo netstat -tlnp | grep :8080

# Check logs
sudo journalctl -u emall-backend -n 50
```

#### 2. Database Connection Issues
```bash
# Test database connection
mysql -u emall_user -p -h localhost emall_prod

# Check database status
sudo systemctl status mysql

# Verify user permissions
mysql -u root -p -e "SHOW GRANTS FOR 'emall_user'@'localhost';"
```

#### 3. Frontend Not Loading
```bash
# Check Nginx status
sudo systemctl status nginx

# Test Nginx configuration
sudo nginx -t

# Check file permissions
ls -la /var/www/emall/frontend/
```

#### 4. SSL Certificate Issues
```bash
# Check certificate validity
openssl x509 -in /etc/ssl/certs/emall.crt -text -noout

# Test SSL configuration
curl -I https://your-domain.com

# Check certificate expiration
echo | openssl s_client -servername your-domain.com -connect your-domain.com:443 2>/dev/null | openssl x509 -noout -dates
```

---

## Rollback Procedures

### Quick Rollback
```bash
# 1. Stop current application
sudo systemctl stop emall-backend

# 2. Restore previous JAR file
sudo cp /opt/backups/emall/previous/emall-backend.jar /opt/emall/

# 3. Restore database (if needed)
mysql -u emall_user -p emall_prod < /opt/backups/emall/emall_backup_YYYYMMDD.sql

# 4. Start application
sudo systemctl start emall-backend
```

### Verification Steps
```bash
# Check application health
curl https://your-domain.com/api/actuator/health

# Verify frontend loading
curl -I https://your-domain.com

# Check logs for errors
sudo journalctl -u emall-backend -n 20
```

---

## Maintenance Schedule

### Daily Tasks
- [ ] Check application health endpoints
- [ ] Monitor system resources (CPU, memory, disk)
- [ ] Review application logs for errors
- [ ] Verify backup completion

### Weekly Tasks
- [ ] Review security logs
- [ ] Check SSL certificate expiration
- [ ] Update system packages
- [ ] Performance monitoring review

### Monthly Tasks
- [ ] Full system backup verification
- [ ] Security audit and updates
- [ ] Database maintenance and optimization
- [ ] Capacity planning review

---

## Support and Contacts

### Emergency Contacts
- **System Administrator**: admin@your-company.com
- **Database Administrator**: dba@your-company.com
- **Security Team**: security@your-company.com

### Documentation Links
- **Application Documentation**: [Internal Wiki Link]
- **API Documentation**: https://your-domain.com/api/swagger-ui.html
- **Monitoring Dashboard**: [Monitoring System Link]

### Vendor Support
- **Spring Boot**: https://spring.io/support
- **Angular**: https://angular.io/support
- **MySQL**: https://www.mysql.com/support/

---

## Deployment Checklist

### Pre-Deployment
- [ ] Environment variables configured
- [ ] Database setup completed
- [ ] SSL certificates installed
- [ ] Backup procedures tested
- [ ] Monitoring configured

### Deployment
- [ ] Frontend build completed successfully
- [ ] Backend build completed successfully
- [ ] Database migrations applied
- [ ] Application deployed and started
- [ ] Health checks passing

### Post-Deployment
- [ ] Functionality testing completed
- [ ] Performance monitoring active
- [ ] Backup verification completed
- [ ] Documentation updated
- [ ] Team notified of deployment

**Deployment Status**: Ready for Production ✅