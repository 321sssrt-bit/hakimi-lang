// 奥特曼浏览器宿主 (OpenAI 梗扩展): 网页 Playground 专用的极薄浏览器宿主桥接

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export async function 执行异步JS(代码, 运行时对象) {
  const 执行器 = new AsyncFunction('__hkm', String(代码));
  return await 执行器(运行时对象);
}

export function 构造正则(模式, 标志) {
  return 标志 !== undefined && 标志 !== null ? new RegExp(模式, 标志) : new RegExp(模式);
}

export function 读文件() {
  throw new Error('浏览器环境不支持直接读本地文件');
}

export function 写文件() {
  throw new Error('浏览器环境不支持直接写本地文件');
}

export function 执行Python() {
  throw new Error('浏览器环境不支持直接调用 python3');
}
