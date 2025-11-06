import { topics } from "@qa/common";
import { natsConnect } from "./nats";

(async () => {
  const { nc, sc } = await natsConnect();
  const sub = nc.subscribe(topics.runReq);
  console.log("[ui-agent] listening:", topics.runReq);

  for await (const m of sub) {
    const payload = sc.decode(m.data);
    console.log("[ui-agent] got task:", payload);
    await nc.publish(
      topics.runRes,
      sc.encode(JSON.stringify({ status: "ACK", receivedAt: new Date().toISOString() }))
    );
  }
})();
