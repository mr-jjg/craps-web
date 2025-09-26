# ---- Build Angular ----
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Build for the subpath /craps-web/
# (If you already rewired baseHref in angular.json, you can drop the flags.)
RUN npm run build -- --configuration production --base-href /craps-web/

# Normalize build output to a known folder
# Finds the directory that contains index.html and copies it to /app/build_out
RUN sh -c 'set -e; \
  OUT=$(find dist -type f -name index.html | head -n1 | xargs -r dirname); \
  echo "Detected Angular output: $OUT"; \
  mkdir -p /app/build_out; \
  cp -r "$OUT"/. /app/build_out/'

# ---- Serve with nginx ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build_out /usr/share/nginx/html
EXPOSE 80

