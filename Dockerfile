FROM node:latest

WORKDIR /app

COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json

RUN npm ci

COPY . .

RUN npm run build

ENV DEFAULT_PORT=3001
ENV FRONTPAGE_ROUTE=frontpage
ENV ARTICLE_ROUTE=article
ENV LISTING_ROUTE=listing
ENV TAGS_ROUTE=tags

CMD ["npm", "run", "exec"]