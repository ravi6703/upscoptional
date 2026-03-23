#!/bin/bash
set -e

# package.json
cat > package.json << 'PKG'
{"name":"upsc-decision-system","version":"1.0.0","private":true,"scripts":{"dev":"next dev","build":"next build","start":"next start"},"dependencies":{"next":"^15.0.0","react":"^19.0.0","react-dom":"^19.0.0","@supabase/supabase-js":"^2.45.0"},"devDependencies":{"typescript":"^5.0.0","@types/react":"^19.0.0","@types/node":"^22.0.0","tailwindcss":"^4.0.0","@tailwindcss/postcss":"^4.0.0","postcss":"^8.0.0"}}
PKG

# tsconfig
cat > tsconfig.json << 'TSC'
{"compilerOptions":{"target":"ES2017","lib":["dom","dom.iterable","esnext"],"allowJs":true,"skipLibCheck":true,"strict":false,"noEmit":true,"esModuleInterop":true,"module":"esnext","moduleResolution":"bundler","resolveJsonModule":true,"isolatedModules":true,"jsx":"preserve","incremental":true,"plugins":[{"name":"next"}],"paths":{"@/*":["./src/*"]}},"include":["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts"],"exclude":["node_modules"]}
TSC

# next config
cat > next.config.ts << 'NC'
import type { NextConfig } from "next";
const nextConfig: NextConfig = {};
export default nextConfig;
NC

# postcss
cat > postcss.config.mjs << 'PC'
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
PC

# next-env
cat > next-env.d.ts << 'NE'
/// <reference types="next" />
/// <reference types="next/image-types/global" />
NE

# env
cat > .env.local << 'ENV'
NEXT_PUBLIC_SUPABASE_URL=https://myfxdgratbeveoqmjhjt.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15ZnhkZ3JhdGJldmVvcW1qaGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxOTY2MjMsImV4cCI6MjA4OTc3MjYyM30.1_IEZLMdx1W6C5oxoXubodFQYtvQh9_tVZu4Z0WwNIM
ENV

# gitignore
cat > .gitignore << 'GI'
node_modules/
.next/
.env.local
GI

# README
cat > README.md << 'RM'
# UPSC Optional Decision System
7-stage AI-powered decision system for choosing your UPSC optional subject.
Built with Next.js + Supabase + Claude API.
RM

mkdir -p src/app src/lib
echo "Base files created"
