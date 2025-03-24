export const formattedTimestamp = (
  createdAt: string | number | Date
): string => {
  const now = new Date();
  const messageDate = new Date(createdAt);

  const isToday = now.toDateString() === messageDate.toDateString();

  const isThisWeek =
    now.getFullYear() === messageDate.getFullYear() &&
    Math.floor(
      (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60 * 24)
    ) < 7;

  const isThisMonth =
    now.getFullYear() === messageDate.getFullYear() &&
    now.getMonth() === messageDate.getMonth();

  if (isToday) {
    return `${messageDate.getHours()}:${
      messageDate.getMinutes() < 10 ? '0' : ''
    }${messageDate.getMinutes()}`;
  }

  if (isThisWeek) {
    return `${messageDate.toLocaleString('en-US', { weekday: 'short' })}`;
  }

  if (isThisMonth) {
    return `${messageDate.getDate()} ${messageDate.toLocaleString('en-US', {
      month: 'short',
    })}`;
  }

  return `${messageDate.getDate()} ${messageDate.toLocaleString('en-US', {
    month: 'short',
  })} ${messageDate.getFullYear()}`;
};
