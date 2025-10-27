export default function handler(req,res){
  const body = req.method==='POST' ? req.body : {};
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
  if(!body.password) return res.status(400).json({error:'missing'});
  if(body.password !== ADMIN_PASSWORD) return res.status(401).json({error:'invalid'});
  return res.status(200).json({token: 'demo-admin-token'});
}