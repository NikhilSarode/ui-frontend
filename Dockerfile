# Stage 1: build Angular app
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . .
RUN npx ng build --configuration production

# Stage 2: serve with nginx (optimized)
FROM nginx:alpine
# remove default nginx html
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ui-frontend/browser /usr/share/nginx/html
EXPOSE 7070
CMD ["nginx", "-g", "daemon off;"]
