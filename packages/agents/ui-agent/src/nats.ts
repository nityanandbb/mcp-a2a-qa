import { connect, StringCodec, NatsConnection } from "nats";
export async function natsConnect() {
  const nc: NatsConnection = await connect({ servers: process.env.NATS_URL ?? "nats://localhost:4222" });
  const sc = StringCodec();
  return { nc, sc };
}
