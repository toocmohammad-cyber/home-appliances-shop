import fs from 'fs'
import path from 'path'
export default function handler(req,res){
  const auth = req.headers.authorization || '';
  const token = auth.replace('Bearer ','').trim();
  if(!token) return res.status(401).json({error:'unauthorized'});
  const p = path.join(process.cwd(),'data','db.json');
  const db = JSON.parse(fs.readFileSync(p,'utf8'));
  return res.status(200).json({orders: db.orders || []});
}