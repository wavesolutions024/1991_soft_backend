import cron from "node-cron";
import { database } from "../db/database.js";
import { sendBirthdayNotification } from "../services/WhatsappService.js";
import {
  getTodayBirthdayCustomers,
  getUpcomingBirthdayCustomers,
} from "../controller/NotificationController.js";

cron.schedule("* * * * *", async () => {
  try {
    const [result] = await database.query(
      `UPDATE clients
       SET access = TRUE
       WHERE access = FALSE
         AND created_at <= DATE_SUB(CURRENT_TIMESTAMP, INTERVAL 10 MINUTE)`
    );

    if (result.affectedRows > 0) {
      console.log(`Enabled access for ${result.affectedRows} clients.`);
    }
  } catch (error) {
    console.error("Client access cron error:", error);
  }
});

cron.schedule(
  "0 10 * * *",
  async () => {
    console.log("Birthday cron started:", new Date());

    try {
      const numbers = await getTodayBirthdayCustomers();

      console.log("Today's birthdays:", numbers.length);

      if (numbers.length > 0) {
        await sendBirthdayNotification(numbers);
      } else {
        console.log("No birthdays today.");
      }
    } catch (error) {
      console.error("Birthday cron error:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);

cron.schedule(
  "55 9 * * *",
  async () => {
    console.log("Upcoming birthday cron started:", new Date());

    try {
      const numbers = await getUpcomingBirthdayCustomers();

      console.log("Upcoming birthdays:", numbers.length);

      if (numbers.length > 0) {
        await sendBirthdayNotification(numbers);
      } else {
        console.log("No upcoming birthdays.");
      }
    } catch (error) {
      console.error("Upcoming birthday cron error:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);
