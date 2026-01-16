import { Queue } from "bullmq";
const fileQueueName = "file-processing-queue";
const fileQueue = new Queue(fileQueueName, {
    connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: parseInt(process.env.REDIS_PORT || "6379"),
    },
});
export { fileQueue, fileQueueName };
//# sourceMappingURL=file.queue.js.map