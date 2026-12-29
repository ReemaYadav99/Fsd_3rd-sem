FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production || npm install --omit=dev

COPY . .

ENV PORT=5050
EXPOSE 5050

CMD ["npm", "start"]
