FROM node:20-alpine

WORKDIR /app

COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

COPY backend/ ./backend/
COPY frontend/build/ ./frontend/build/

EXPOSE 4000

ENV PORT=4000
CMD ["node", "backend/index.js"]
