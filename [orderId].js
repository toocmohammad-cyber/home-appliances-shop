import fs from 'fs'
import path from 'path'
export default function handler(req,res){
  const { orderId } = req.query;
  const p = path.join(process.cwd(),'data','db.json');
  const db = JSON.parse(fs.readFileSync(p,'utf8'));
  const ord = (db.orders||[]).find(o=>o.id===orderId);
  if(!ord) return res.status(404).send('Order not found');
  ord.status = 'paid';
  ord.paidAt = new Date().toISOString();
  fs.writeFileSync(p, JSON.stringify(db, null, 2), 'utf8');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end(`<h3>پرداخت شبیه‌سازی شد برای سفارش ${orderId}</h3><p>وضعیت پرداخت: موفق</p><p><a href="/">بازگشت به سایت</a></p>`);
}