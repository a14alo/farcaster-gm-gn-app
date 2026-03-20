import type { Metadata } from 'next';
import '@coinbase/onchainkit/styles.css';
import './globals.css';
import { Providers } from './providers';
import FarcasterWrapper from "@/components/FarcasterWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        <html lang="en">
          <body>
            <Providers>
      <FarcasterWrapper>
        {children}
      </FarcasterWrapper>
      </Providers>
          </body>
        </html>
      );
}

export const metadata: Metadata = {
        title: "Farcaster GM Mini-App",
        description: "Connect your Base wallet and tap the \"gm\" button to send a daily greeting. Track your streaks locally and view transaction history, all within the Farcaster app.",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_f0e3af39-1499-4a60-9f5b-c67eff533e03-DV1xCkM31yNwprxc53KjvCRI7LYOK6","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"Farcaster GM Mini-App","url":"https://chest-nation-434.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
