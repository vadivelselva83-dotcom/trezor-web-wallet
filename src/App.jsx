import { useEffect, useState } from "react";
import TrezorConnect from "@trezor/connect-web";

function App() {
  const [address, setAddress] = useState(null);

  useEffect(() => {
    TrezorConnect.init({
      connectSrc: "https://connect.trezor.io/9/", // latest version
      manifest: {
        email: "you@example.com",
        appUrl: "https://yourdomain.com",
      },
    });
  }, []);

  const getAddress = async () => {
    const result = await TrezorConnect.getAddress({
      path: "m/44'/0'/0'/0/0",
      coin: "btc",
    });
    if (result.success) setAddress(result.payload.address);
    else alert(result.payload.error);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Trezor Web Wallet</h2>
      <button onClick={getAddress}>Get BTC Address from Trezor</button>
      {address && <p>Address: {address}</p>}
    </div>
  );
}
export default App;
