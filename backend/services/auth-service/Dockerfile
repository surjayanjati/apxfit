FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

RUN npm ci

COPY . .

# Install dependencies
RUN npm run build



RUN npm prune --production

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3001/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"


# Start application
CMD ["npm", "start"]
