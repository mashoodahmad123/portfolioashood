import '@fontsource-variable/inter';
import './globals.css';

export const metadata = {
  title: 'Mashood Ahamad | React.js and full stack developer, Delhi',
  description: 'Portfolio of Mashood Ahamad: React.js, Node.js and Laravel developer with projects like Vedobi and Shipmozo.',
};

const themeJs = `(function(){try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
document.addEventListener('click',function(e){var b=e.target.closest('#theme');if(!b)return;var d=document.documentElement,n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}})})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeJs }} /></head>
      <body>{children}</body>
    </html>
  );
}
