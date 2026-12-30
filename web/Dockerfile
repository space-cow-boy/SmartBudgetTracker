FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --verbose --fetch-timeout=600000 --fetch-retries=2

COPY . .

ENV DATABASE_URL="postgresql://budget:budget@localhost:5432/smartbudget?schema=public"
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run db:generate

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
