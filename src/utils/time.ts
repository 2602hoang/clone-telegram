export function formatTime(timestamp: string) {
  const date = new Date(timestamp);
  const formattedDate = date.toLocaleString('en-US', {
    timeStyle: 'short',
    hourCycle: 'h23',
  });
  return formattedDate;
}
