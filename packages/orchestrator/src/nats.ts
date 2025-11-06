import { connect, StringCodec, NatsConnection } from "nats";

export async function natsConnect(): Promise<{
  nc: NatsConnection;
  sc: ReturnType<typeof StringCodec>;
}> {
  const nc = await connect({ servers: process.env.NATS_URL ?? "nats://localhost:4222" });
  const sc = StringCodec();
  return { nc, sc };
}
