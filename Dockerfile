# Pakai Node 22 Alpine sebagai base image
FROM node:22-alpine

# Set folder kerja aplikasi di dalam container
WORKDIR /app

# Aktifkan corepack supaya pnpm otomatis tersedia sesuai packageManager
RUN corepack enable

# Copy manifest, lockfile, dan config workspace dulu untuk cache layer install
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependency sesuai lockfile
RUN pnpm install --frozen-lockfile

# Copy semua source code project ke container
COPY . .

# Terima URL API dari build arg, default ke dummyjson
ARG NEXT_PUBLIC_URL=https://dummyjson.com

# Expose URL API ke environment build dan runtime
ENV NEXT_PUBLIC_URL=$NEXT_PUBLIC_URL

# Build aplikasi Next.js untuk production
RUN pnpm build

# Set port default Next.js
ENV PORT=3000

# Bind server ke semua interface supaya bisa diakses dari luar container
ENV HOSTNAME=0.0.0.0

# Buka port 3000
EXPOSE 3000

# Jalankan server production Next.js
CMD ["pnpm", "start"]