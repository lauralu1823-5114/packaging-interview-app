import {NextResponse} from 'next/server';
export async function POST(req:Request){const body=await req.json();return NextResponse.json({report:`基于目前${body?.count||0}位受访人反馈生成汇报结论。请以数据库统计数字为准。`});}
