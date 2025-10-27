export default function About(){
  return (
    <div>
      <header className="header">
        <div className="logo"><img src="/logo.svg" alt="فروشگاه طوسی" /></div>
        <nav className="nav">
          <a onClick={()=>window.location='/'}>خانه</a>
          <a onClick={()=>window.location='/products'}>محصولات</a>
        </nav>
      </header>
      <main className="container">
        <h2>درباره ما</h2>
        <p>فروشگاه لوازم خانگی طوسی، ارائه‌دهندهٔ محصولات اصلی ایرانی و خارجی با تمرکز بر کیفیت و خدمات پس از فروش. آدرس: مشهد، بعد از سناباد ۵۹، جنب نیک لوستر، پلاک ۷۱۹</p>
      </main>
      <footer className="footer">© 2025 فروشگاه لوازم خانگی طوسی — مشهد</footer>
    </div>
  )
}