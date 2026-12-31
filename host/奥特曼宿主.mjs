// 奥特曼宿主 (OpenAI 梗扩展): 极薄 Node.js 底层宿主桥接壳
// 仅提供 .hkm 无法直接接触操作系统/引擎的最小原语，不含任何编译逻辑。

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as readline from 'node:readline';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export function 读文件(路径) {
  return fs.readFileSync(路径, 'utf8');
}

export function 写文件(路径, 内容) {
  fs.mkdirSync(path.dirname(路径), { recursive: true });
  fs.writeFileSync(路径, 内容, 'utf8');
}

export function 复制文件(源路径, 目标路径) {
  fs.mkdirSync(path.dirname(目标路径), { recursive: true });
  fs.copyFileSync(源路径, 目标路径);
}

export function 建目录(路径) {
  fs.mkdirSync(路径, { recursive: true });
}

export function 文件存在(路径) {
  return fs.existsSync(路径);
}

export function 列目录(路径) {
  return fs.readdirSync(路径);
}

export function 拼路径(...段) {
  return path.join(...段);
}

export function 解路径(...段) {
  return path.resolve(...段);
}

export function 取目录(路径) {
  return path.dirname(路径);
}

export function 取文件名(路径) {
  return path.basename(路径);
}

export function 取扩展名(路径) {
  return path.extname(路径);
}

export function 当前目录() {
  return process.cwd();
}

export function 取命令行参数() {
  return process.argv.slice(2);
}

export function 设退出码(码) {
  process.exitCode = 码;
}

export function 退出进程(码) {
  process.exit(码);
}

export function 写标准输出(文本) {
  process.stdout.write(String(文本));
}

export function 写标准错误(文本) {
  process.stderr.write(String(文本));
}

export function 标准输入是终端() {
  return Boolean(process.stdin.isTTY);
}

export function 同步读管道输入() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

export function 同步读终端一行(提示词) {
  if (提示词) {
    process.stdout.write(String(提示词));
  }
  const chunks = [];
  const buf = Buffer.alloc(1);
  while (true) {
    let bytesRead = 0;
    try {
      bytesRead = fs.readSync(0, buf, 0, 1, null);
    } catch (err) {
      const code = err && err.code;
      if (code === 'EAGAIN') continue;
      break;
    }
    if (bytesRead <= 0) break;
    const byte = buf[0];
    if (byte === 0x0a) break;
    if (byte === 0x0d) continue;
    chunks.push(Buffer.from([byte]));
  }
  return Buffer.concat(chunks).toString('utf8');
}

export function 创建终端接口() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: Boolean(process.stdin.isTTY),
  });
}

export function 执行Python(代码) {
  return execFileSync('python3', ['-c', String(代码)], {
    encoding: 'utf8',
    timeout: 10000,
  });
}

export async function 执行异步JS(代码, 运行时对象) {
  const 执行器 = new AsyncFunction('__hkm', String(代码));
  return await 执行器(运行时对象);
}

export function 构造正则(模式, 标志) {
  return 标志 !== undefined && 标志 !== null ? new RegExp(模式, 标志) : new RegExp(模式);
}

export async function 动态导入模块(文件路径) {
  return await import(pathToFileURL(path.resolve(文件路径)).href);
}
