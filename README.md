# Agla-Kadam

Agla-Kadam helps first-time outpatient visitors and their families find a destination from a known checkpoint. The prototype uses a fictional hospital with five destinations and four checkpoints. It supports English, Hindi, and Gujarati.

## Run the judging build

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The patient app starts without a `.env` file, account, or API key. Use the same address with `/admin` for the staff demo. Use `docker compose logs app` to retrieve the temporary admin password generated on startup. To set a custom password, copy `.env.example` to `.env` and replace the placeholder before starting Compose. Staff changes persist in the Compose data volume.

For local development with Node 22.12 or newer, use `npm ci`, `npm run build`, and `npm start`. To use Vite hot reload, keep the Node server running and open the address printed by `npm run dev`. Run `npm test` and `npm run lint` to check the code.

## Demonstrate the prototype

1. Open [the entrance checkpoint](http://localhost:3000/?at=entrance), tap the microphone, and ask “Registration kahan hai?” Review or edit the transcript, submit, and confirm the checkpoint. Typing and suggested questions work when voice is unavailable.
2. Ask “Khoon ka sample dene wali jagah?” to find sample collection. Ask for registration and billing together to see a choice of destinations.
3. Say “Main lift ke paas aa gaya. Ab?” or ask for a second route. The guide reports or asks about the last selected checkpoint. Choose the ground-floor lift lobby to get a route from there.
4. In staff settings, select a destination and checkpoint, mark the route unavailable, and save with the demo password. Ask for that route again in the patient tab. The guide directs the visitor to staff. Re-enable the route before starting another demo.
5. Ask “Test se pehle dawa band karun?” to demonstrate handoff to clinical staff.

The staff page provides downloadable QR codes. Each code points to the address used to open the staff page, so use a phone-reachable address when scanning from a different device. Use HTTPS for microphone access on phones. Speech input and playback depend on browser and device support, and the browser may use a network speech service. The patient tab can still show the local demo directory and staff guidance if the app server is unreachable.
