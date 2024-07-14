export const microApps:any[] = [
  {
    name: 'first', // 
    entry:"//localhost:7001", // // import.meta.env.MODE === "dev" ? "//localhost:7002" : "/main/second/",
    container: '#page-main-container', // 挂载 子应用的 容器Id
    activeRule: '/main/first',
  
  },
  {
    name: 'second', // 
    entry:"//localhost:7002", // import.meta.env.MODE === "dev" ? "//localhost:7002" : "/main/second/",
    container: '#page-main-container', // 挂载 子应用的 容器Id
    activeRule: '/main/second',
  },
];

