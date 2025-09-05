FROM node:22-alpine 

WORKDIR /app

COPY package*.json ./

# RUN -> Executes commands in build time
RUN npm install

COPY . .

EXPOSE 5173

# CMD -> Executes commands in Container Run time
CMD ["npm", "run", "dev"]

# Build the image like this => docker build -t vite-test .
# Run the container like this => docker run -p 5173:5173 vite-test