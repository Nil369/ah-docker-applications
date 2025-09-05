# +++++ Stage 1: Build Stage +++++

FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .



# +++++ Stage 2: Production Stage +++++

FROM node:22-alpine AS prod

WORKDIR /app
COPY --from=builder /app /app

ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]

# Build the image like this => docker build -t express-multistage .
# Run the container like this => docker run -p 4000:3000 -e PORT=3000 --rm express-multistage