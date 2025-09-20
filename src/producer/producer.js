
import kafka from "../lib/kafka.js";

const producer = kafka.producer();

const run = async () => {
  await producer.connect();

  const message = {
    userId: "123",
    type: "EMAIL",
    content: "Welcome to our platform!",
  };

  await producer.send({
    topic: "notifications",
    messages: [{ value: JSON.stringify(message) }],
  });

  console.log("Notification sent:", message);
  await producer.disconnect();
};

run().catch(console.error);
