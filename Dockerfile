FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY app/ ./

RUN npm install
RUN npm run build

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", ".output/server/index.mjs"]