import { Queue } from "bullmq";
declare const fileQueueName = "file-processing-queue";
declare const fileQueue: Queue<any, any, string, any, any, string>;
export { fileQueue, fileQueueName };
//# sourceMappingURL=file.queue.d.ts.map