import fs from 'fs'
import path from 'path'

export default function Home({products}){
  return (
    <div>
      <header className="header">
        <div className="logo"><img src="/logo.svg" alt="فروشگاه طوسی" /></div>
        <nav className="nav">
          <a onClick={()=>window.location='/'}>خانه</a>
          <a onClick={()=>window.location='/products'}>محصولات</a>
          <a onClick={()=>window.location='/about'}>درباره ما</a>
        </nav>
        <div style={{display:'flex',gap:12}}>
          <button className="btn" onClick={()=>window.location='/admin'}>پنل مدیریت</button>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <h1>فروشگاه لوازم خانگی طوسی</h1>
            <p className="small">انتخاب هوشمندانه برای خانه‌های مدرن</p>
            <div style={{marginTop:12}}><button className="btn" onClick={()=>window.location='/products'}>مشاهده محصولات</button></div>
          </div>
          <div style={{marginLeft:'auto'}}><img src="/logo.svg" alt="hero" /></div>
        </section>

        <section style={{marginTop:20}}>
          <h2>پیشنهاد ما</h2>
          <div className="grid">
            {products.map(p=>(
              <div className="card" key={p.id}>
                <img src={p.images[0]} alt={p.title} />
                <h3>{p.title}</h3>
                <div className="small">{p.brand}</div>
                <div className="price">{p.price.toLocaleString()} {p.currency}</div>
                <div style={{marginTop:8}}><button className="btn" onClick={()=>window.location='/products'}>مشاهده</button></div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">© 2025 فروشگاه لوازم خانگی طوسی — مشهد</footer>
    </div>
  )
}

export async function getStaticProps(){
  const p = path.join(process.cwd(),'data','db.json');
  const db = JSON.parse(fs.readFileSync(p,'utf8'));
  return { props: { products: db.products.slice(0,3) } }
}