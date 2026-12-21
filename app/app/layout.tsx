import type { Metadata } from 'next';

export const metadata: Metadata = {

  title: 'Courier OS',

  description: 'Личный финансовый трекер курьера'

};

export default function RootLayout({

  children

}: Readonly<{ children: React.ReactNode }>) {

  return (

    <html lang="ru">

      <body style={{

        margin: 0,

        background: '#0b0e13'

      }}>

        {children}

      </body>

    </html>

  );

}
