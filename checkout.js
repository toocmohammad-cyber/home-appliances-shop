import fs from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

export default function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end();
  const body = req.body || {};
  const items = body.items || [];
  const customer = body.customer || {};
  if(!items.length) return res.status(400).json({error:'سبد خالی'});
  const total = items.reduce((s,i)=> s + (i.price||0)*(i.qty||1), 0);
  const id = randomUUID();
  const p = path.join(process.cwd(),'data','db.json');
  const db = JSON.parse(fs.readFileSync(p,'utf8'));
  const order = { id, items, customer, total, currency:'تومان', status:'pending', createdAt: new Date().toISOString() };
  db.orders.push(order);
  fs.writeFileSync(p, JSON.stringify(db, null, 2), 'utf8');
  const payment_url = `/api/payment/simulate/${id}`;
  return res.status(200).json({ok:true, orderId:id, payment_url});
}