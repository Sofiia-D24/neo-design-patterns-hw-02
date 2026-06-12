import { INotificationSender } from "../core/interfaces";

export class NotificationService {
  private senders: INotificationSender[] = [];

  addSender(sender: INotificationSender): void {
    this.senders.push(sender);
  }

  notify(recipient: string, message: string): void {
    this.senders.forEach((sender) => sender.send(recipient, message));
  }
}
