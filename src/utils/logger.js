const winston = require('winston');
const DailyRotateFile = require('winston-daily-rotate-file');

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const level = () => {
  const env = process.env.NODE_ENV || 'development';
  return env === 'development' ? 'debug' : 'info';
};

 const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',

};

winston.addColors(colors);

 const format = winston.format.combine(
  winston.format.timestamp({ format: 'DD-MM-YYYY HH:mm:ss:ms' }),
   winston.format.errors({ stack: true }), 
  winston.format.splat(),
  winston.format.json()  
);

 const transports = [
  new DailyRotateFile({
    filename: 'logs/error-%DATE%.log',
    datePattern: 'DD-MM-YYYY',
    zippedArchive: true, 
    maxSize: '20m',       
    maxFiles: '14d',     
    level: 'error',
  }),
  new DailyRotateFile({
    filename: 'logs/combined-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
  }),
];

if (process.env.NODE_ENV !== 'production') {
  transports.push(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize({ all: true }),
        winston.format.printf(
          (info) => `${info.timestamp} [${info.level}]: ${info.message} ${info.stack || ''}`
        )
      ),
    })
  );
} else {
  transports.push(new winston.transports.Console());
}

const logger = winston.createLogger({
  level: level(),
  levels,
  format,
  transports,
});

module.exports = logger;