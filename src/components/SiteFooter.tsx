export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="logo-mark">SAO</p>
          <p className="logo-sub">ALICIZATION — War of Underworld</p>
        </div>
        <div className="footer-links">
          <div>
            <h5>RELATED</h5>
            <ul>
              <li><a href="#">SAO Main Site</a></li>
              <li><a href="#">10th Anniversary</a></li>
              <li><a href="#">Dengeki Bunko</a></li>
            </ul>
          </div>
          <div>
            <h5>GAMES</h5>
            <ul>
              <li><a href="#">Alicization Lycoris</a></li>
              <li><a href="#">Last Recollection</a></li>
              <li><a href="#">Fractured Daydream</a></li>
            </ul>
          </div>
          <div>
            <h5>LEGAL</h5>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="copyright">
        This is a non-commercial fan-made tribute site. Original work © Reki Kawahara / KADOKAWA / SAO-A Project.
      </p>
    </footer>
  );
}
