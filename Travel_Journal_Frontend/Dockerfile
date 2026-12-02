# Stage 1: Build the frontend
FROM node:18 as build

WORKDIR /app

# Accept build argument for API URL
ARG REACT_APP_API_URL=http://localhost:5000/
ENV REACT_APP_API_URL=$REACT_APP_API_URL

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build   # <-- This creates /app/build

# Stage 2: Serve with NGINX
FROM nginx:alpine

# Copy build folder to nginx html directory
COPY --from=build /app/build /usr/share/nginx/html

# Copy NGINX config for React Router support
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
