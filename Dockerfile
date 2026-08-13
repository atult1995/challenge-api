FROM node:20-alpine as builder

WORKDIR /app

COPY package*.json .

RUN npm ci --only=production

COPY . .

# always remember this is container port
ENV PORT 8080

EXPOSE 8080

CMD ["node","server.js"]

