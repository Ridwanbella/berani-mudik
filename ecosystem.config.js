module.exports = {
    apps: [
        {
            name: "berani-mudik",
            script: "/var/www/berani-mudik/.next/standalone/server.js",
            cwd: "/var/www/berani-mudik",
            instances: 4,
            exec_mode: "cluster",
            watch: false,
            env: {
                NODE_ENV: "production",
                PORT: 3000,
                NODE_OPTIONS: "--max-old-space-size=512",
                HOSTNAME: "0.0.0.0",
            },
            max_memory_restart: "400M",
            error_file: "/home/beranimudik/.pm2/logs/berani-mudik-error.log",
            out_file: "/home/beranimudik/.pm2/logs/berani-mudik-out.log",
            merge_logs: true,
            log_date_format: "YYYY-MM-DD HH:mm:ss Z",
            kill_timeout: 5000,
        },
    ],
};
