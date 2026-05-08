type LogLevel = "error" | "warn" | "info" | "debug";

const priorities: Record<LogLevel, number> = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const currentLevel = (process.env.LOG_LEVEL as LogLevel | undefined) ?? "info";

function shouldLog(level: LogLevel) {
  return priorities[level] <= priorities[currentLevel];
}

function format(level: LogLevel, message: string, meta?: unknown) {
  const ts = new Date().toISOString();
  const base = `[${ts}] [${level.toUpperCase()}] ${message}`;

  if (meta === undefined) return base;
  if (meta instanceof Error) return `${base}\n${meta.stack ?? meta.message}`;

  try {
    return `${base} ${JSON.stringify(meta)}`;
  } catch {
    return `${base} ${String(meta)}`;
  }
}

export const logger = {
  error(message: string, meta?: unknown) {
    if (shouldLog("error")) console.error(format("error", message, meta));
  },
  warn(message: string, meta?: unknown) {
    if (shouldLog("warn")) console.warn(format("warn", message, meta));
  },
  info(message: string, meta?: unknown) {
    if (shouldLog("info")) console.log(format("info", message, meta));
  },
  debug(message: string, meta?: unknown) {
    if (shouldLog("debug")) console.log(format("debug", message, meta));
  },
};