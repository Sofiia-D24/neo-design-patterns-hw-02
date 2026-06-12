import { User } from "./models/User";
import { Logger } from "./services/Logger";
import { EmailNotification } from "./services/EmailNotification";
import { SMSNotification } from "./services/SMSNotification";
import { PushNotification } from "./services/PushNotification";
import { NotificationService } from "./services/NotificationService";

const user = new User("user@example.com", "+1234567890", "device-token-123");
const logger = new Logger();

const notificationService = new NotificationService();
notificationService.addSender(new EmailNotification(logger));
notificationService.addSender(new SMSNotification(logger));
notificationService.addSender(new PushNotification(logger));

notificationService.notify(user.email, "Ваш платіж оброблено успішно!");
notificationService.notify(user.phone, "Ваш платіж оброблено успішно!");
notificationService.notify(user.deviceToken, "Ваш платіж оброблено успішно!");
