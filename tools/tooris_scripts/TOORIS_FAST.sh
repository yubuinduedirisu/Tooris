#!/bin/bash
echo "===== TOORIS FAST CLEAN ====="
rm -rf .next node_modules/.cache .turbo
npm cache clean --force 2>/dev/null
find . -name "*.log" -not -path "./node_modules/*" -delete 2>/dev/null
echo "DONE - Now light and fast"
du -sh .next 2>/dev/null || echo "No .next folder"
free -h
