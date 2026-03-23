# 1inch Trading Microservices

NestJS application with two endpoints for Ethereum gas price and UniswapV2 swap estimation.

## Endpoints

- `GET /gasPrice` — Returns cached Ethereum gas price (<50ms response)
- `GET /return/:fromTokenAddress/:toTokenAddress/:amountIn` — Off-chain UniswapV2 swap estimation using the constant product formula

## Setup

```bash
pnpm install
cp .env.example .env
# Edit .env with your RPC URL
```

## Running

```bash
# development (watch mode)
pnpm run start:dev

# production
pnpm run build
pnpm run start:prod
```

## Testing

```bash
# unit tests
pnpm run test

# test gas price
curl http://localhost:3005/gasPrice

# test swap: 1 WETH → USDC
curl http://localhost:3005/return/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48/1000000000000000000
```

## Common Token Addresses

| Token | Address |
|-------|---------|
| WETH | `0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2` |
| USDC | `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` |
| USDT | `0xdAC17F958D2ee523a2206206994597C13D831ec7` |
| DAI | `0x6B175474E89094C44Da98b954EedeAC495271d0F` |

