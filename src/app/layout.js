import {Noto_Kufi_Arabic} from 'next/font/google';
import "./globals.css";
import Navbar from "./components/navbar/page";
import Footer from "./components/footer/page";
import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Script from 'next/script';
// import { icons } from '@react-icons/all-files';
import { AppProvider } from './context/AppContext';

const NotoKufiArabic = Noto_Kufi_Arabic({
  subsets: ['arabic'] 
});
  
    

export const metadata = {
  metadataBase: new URL('https://mostaqel-web.vercel.app'),
  title: "مستقل",
  description: "Mostaqel clone mearn stack iti final project",
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Mostaqel - Freelance marketplace',
    description: 'Freelance marketplace built with Next.js 14, Node/Express and MongoDB: post projects, send proposals, hire freelancers.',
    url: 'https://mostaqel-web.vercel.app',
    siteName: 'Mostaqel',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Mostaqel - freelance marketplace built with Next.js 14',
    }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mostaqel - Freelance marketplace',
    description: 'Freelance marketplace built with Next.js 14, Node/Express and MongoDB: post projects, send proposals, hire freelancers.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {

  return (
    
    <html lang="en">


      <body
        className={NotoKufiArabic.className} 
      >

<AppProvider>
<Navbar></Navbar>



        {children}


<Footer></Footer>
</AppProvider>



   <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          strategy="beforeInteractive" // Or "afterInteractive"
        /> 

      </body>


    </html>
  );


}
