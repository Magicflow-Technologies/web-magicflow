module.exports = {
  apps: [
    {
      name: 'magicflowweb',
      cwd: '/var/www/magicflowweb',
      script: './server.mjs',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: 3013,
      },
    },
  ],
};
