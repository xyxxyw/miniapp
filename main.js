import { sdk } from 'https://esm.sh/@farcaster/miniapp-sdk';

async function start() {
  await sdk.actions.ready();
  const btn = document.getElementById('helloButton');
  const output = document.getElementById('output');
  btn.onclick = () => {
    output.innerText = "🎉 Terima kasih sudah mencoba MiniApp!";
  };
}
start();