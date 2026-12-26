import { NextResponse } from 'next/server';
import os from 'os';

export async function GET() {
  const totalMem = (os.totalmem() / (1024 ** 3)).toFixed(2);
  const freeMem = (os.freemem() / (1024 ** 3)).toFixed(2);
  const usedMem = (Number(totalMem) - Number(freeMem)).toFixed(2);

  return NextResponse.json({
    platform: os.platform(),
    osType: os.type(),
    release: os.release(),
    hostname: os.hostname(),
    cpuModel: os.cpus()[0]?.model || 'Unknown',
    cpuCores: os.cpus().length,
    totalMem: `${totalMem} GB`,
    usedMem: `${usedMem} GB`,
    freeMem: `${freeMem} GB`,
    uptime: `${Math.floor(os.uptime() / 60)} دقيقة`
  });
}
