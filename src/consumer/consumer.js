import kafka from "../lib/kafka.js";

const consumer = kafka.consumer({ groupId: "notification-group" });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "notifications", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const notification = JSON.parse(message.value.toString());
      console.log("New Notification:", notification);

      if (notification.type === "EMAIL") {
        console.log(`Sending email to user ${notification.userId}: ${notification.content}`);
      }
    },
  });
};

run().catch(console.error);
