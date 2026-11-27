# Multi-stage production build for NyayaVani
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install all dependencies including devDependencies for build
RUN npm install

# Copy source code and config
COPY . .

# Build the frontend assets into /app/dist
RUN npm run build

# Production Runner Stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm install --only=production

# Copy compiled frontend from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.js ./server.js

# Expose port 3000
EXPOSE 3000

# Start production server
CMD ["node", "server.js"]
