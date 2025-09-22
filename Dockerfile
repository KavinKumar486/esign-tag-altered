FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

RUN yarn build

WORKDIR /usr/src/app/build

# COPY .env .

CMD ["yarn", "start"]