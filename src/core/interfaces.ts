export interface INotificationSender {
  send(recipient: string, message: string): void;
}

export interface ILogger {
  log(message: string): void;
}
