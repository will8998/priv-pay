module.exports = {
  apps: [
    {
      name: "priv-pay",
      cwd: "/var/www/priv/apps/pay",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3011",
      env: {
        NODE_ENV: "production",
        PORT: 3011,
        NEXT_PUBLIC_SOLANA_RPC: "https://api.devnet.solana.com",
        NEXT_PUBLIC_SOLANA_NETWORK: "devnet",
      },
    },
    {
      name: "priv-api",
      cwd: "/var/www/priv/apps/api",
      script: "node_modules/.bin/tsx",
      interpreter: "/bin/bash",
      args: "src/index.ts",
      env: {
        NODE_ENV: "production",
        PORT: 3012,
        SOLANA_RPC: "https://api.devnet.solana.com",
      },
    },
    {
      name: "priv-relayer",
      cwd: "/var/www/priv/services/relayer",
      script: "node_modules/.bin/tsx",
      interpreter: "/bin/bash",
      args: "src/index.ts",
      env: {
        NODE_ENV: "production",
        PORT: 3013,
        SOLANA_RPC: "https://api.devnet.solana.com",
      },
    },
    {
      name: "priv-bot",
      cwd: "/var/www/priv/apps/bot",
      script: "node_modules/.bin/tsx",
      interpreter: "/bin/bash",
      args: "src/index.ts",
      env: {
        NODE_ENV: "production",
        BOT_MODE: "polling",
        SOLANA_RPC_URL: "https://api.devnet.solana.com",
        PAY_APP_URL: "https://app.priv.ing",
        API_URL: "http://localhost:3012",
      },
    },
  ],
};
