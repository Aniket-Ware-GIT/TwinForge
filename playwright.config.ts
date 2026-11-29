import{defineConfig}from'@playwright/test';
declare const process:{platform:string;env:Record<string,string|undefined>};
if(process.platform==='win32')process.env.ComSpec='C:\\Windows\\System32\\cmd.exe';
export default defineConfig({testDir:'./tests/e2e',use:{baseURL:'http://127.0.0.1:4173',headless:true,launchOptions:{executablePath:process.platform==='win32'?'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe':undefined,args:['--no-proxy-server']}},webServer:{command:'npm run dev -- --host 127.0.0.1 --port 4173',url:'http://127.0.0.1:4173',reuseExistingServer:true,timeout:120000}});
