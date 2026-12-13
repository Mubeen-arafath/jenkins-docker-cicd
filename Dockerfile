FROM node:22-alpine

WORKDIR /app

COPY package.json .

COPY index.js .

COPY app.test.js .

EXPOSE 3000

CMD ["npm", "start"]
