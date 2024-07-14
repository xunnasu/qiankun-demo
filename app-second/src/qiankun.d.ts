declare global {
    interface Window {
      __POWERED_BY_QIANKUN__?: boolean;
      __INJECTED_PUBLIC_PATH_BY_QIANKUN__?: string;
    }
  
    // 添加对 __webpack_public_path__ 的声明
    const __webpack_public_path__: string;
  }
  
  export {};