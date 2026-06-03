import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";
const logFilePath = process.env.LOG_FILE_PATH;

let loggerOptions: pino.LoggerOptions = {
  level: process.env.LOG_LEVEL ?? "info",
  redact: [
    "req.headers.authorization",
    "req.headers.cookie",
    "res.headers['set-cookie']",
  ],
};

let loggerInstance: pino.Logger;

if (logFilePath) {
  const streams: any[] = [
    { stream: process.stdout }
  ];
  try {
    streams.push({ stream: pino.destination({ dest: logFilePath, sync: false, mkdir: true }) });
  } catch (err) {
    console.error("Failed to initialize log file stream:", err);
  }
  loggerInstance = pino(loggerOptions, pino.multistream(streams));
} else {
  if (!isProduction) {
    loggerOptions.transport = {
      target: "pino-pretty",
      options: { colorize: true },
    };
  }
  loggerInstance = pino(loggerOptions);
}

export const logger = loggerInstance;
