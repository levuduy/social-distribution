export function log(message) {
  console.log(
    `[${new Date().toISOString()}] ${message}`
  );
}

export function error(message) {
  console.error(
    `[${new Date().toISOString()}] ERROR: ${message}`
  );
}