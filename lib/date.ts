const articleDate = new Intl.DateTimeFormat("zh-CN", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatDate(date: string) {
  return articleDate.format(new Date(date));
}
