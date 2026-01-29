# Multi-stage build for minimal, stateless image
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
# Install all dependencies (including dev) for build
RUN npm ci

COPY . .
RUN npm run build

# Remove dev dependencies after build to reduce image size (optional, for multi-stage only)
RUN npm prune --production

# Production stage - lightweight nginx
FROM nginx:alpine

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html

# Simple nginx config for SPA
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html; \
        try_files $uri $uri/ /index.html; \
    } \
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ { \
        root /usr/share/nginx/html; \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

# Stateless - no volumes needed
CMD ["nginx", "-g", "daemon off;"]
