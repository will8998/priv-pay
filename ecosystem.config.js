module.exports = {
  apps: [
    {
      name: "priv-web",
      cwd: "/var/www/priv/apps/web",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3010",
      env: {
        NODE_ENV: "production",
        PORT: 3010,
      },
    },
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
  ],
};
