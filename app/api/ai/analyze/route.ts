import {NextResponse} from 'next/server';
export async function POST(req:Request){const body=await req.json(); if(!process.env.OPENAI_API_KEY){return NextResponse.json({summary:'未配置OPENAI_API_KEY，已返回本地规则整理结果。',input:body});} return NextResponse.json({summary:'AI接口占位：生产环境可在此调用大语言模型，且不会覆盖原始记录。',input:body});}
