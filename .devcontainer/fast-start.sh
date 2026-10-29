#!/bin/bash
echo "🚀 Fast Mode..."
rm -rf .next
rm -rf node_modules/.cache
npm run dev -- --turbo --hostname 0.0.0.0 --port 3000
