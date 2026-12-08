import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades near $47,500 on Dec 8, after washing out to $40,833 on Dec 5, its lowest in nearly three years, then a two-day relief bounce of about 16%. The 30-day return is -37%, RSI is near 25, deeply oversold, and price sits far below its 20-day average of $57,000: the trend is still down; this is relief, not reversal. Resistance is $48,900 and $50,200; support is $46,100 and $44,600. Daily volatility runs near $3,800. Funding is near zero, no crowded long to squeeze. Into Christmas, thin year-end liquidity argues for drift, not a new leg, and 24h volume near $50B shows the bounce has real participation. Call: $50,000 on Christmas Day, range $44,000-$56,000, 55% confidence. Wrong if a daily close above $50,200 opens $56,000, or a close below $44,500 reopens the $41,000 lows.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
