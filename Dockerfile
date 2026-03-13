FROM node:18

WORKDIR /app

# install build tools needed for better-sqlite3
RUN apt-get update && apt-get install -y python3 make g++

COPY backend/package*.json ./backend/

RUN cd backend && npm install

COPY . .

EXPOSE 3001

CMD ["node", "backend/server.js"]